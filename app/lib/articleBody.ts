import type { PortableTextBlock } from '@portabletext/react'

import { stripEmoji } from './format'

export type StatsTable = {
  _type: 'statsTable'
  _key: string
  head: string[]
  rows: string[][]
}

type Block = PortableTextBlock | StatsTable

const statsRow = /^(.+?)\s+([\d.,]+%?)\s+([\d.,]+%?)$/

function linesOf(block?: PortableTextBlock) {
  if (block?._type !== 'block' || block.style !== 'normal' || block.listItem) return []

  return block.children
    .map((child) => ('text' in child ? String(child.text) : ''))
    .join('')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

// Στατιστικά γραμμένα με κενά («xG   0.53   0.97»), σε μία ή σε διαδοχικές παραγράφους.
function readStatsTable(blocks: PortableTextBlock[], start: number) {
  const [firstLine, ...lines] = linesOf(blocks[start])
  const head = firstLine?.split(/\s{2,}/) ?? []
  if (head.length !== 3 || statsRow.test(firstLine)) return null

  let next = start + 1
  if (lines.length === 0) {
    while (linesOf(blocks[next]).length === 1 && statsRow.test(linesOf(blocks[next])[0])) {
      lines.push(linesOf(blocks[next])[0])
      next += 1
    }
  }

  const rows = lines.map((line) => line.match(statsRow)?.slice(1))
  if (rows.length < 2 || !rows.every((row) => row !== undefined)) return null

  const table: StatsTable = {
    _type: 'statsTable',
    _key: blocks[start]._key ?? String(start),
    head,
    rows,
  }
  return { table, next }
}

// Κείμενο από επικόλληση έχει αλλαγές γραμμής στη μέση της πρότασης. Εκεί μπαίνει κενό.
function joinBrokenLines(text: string) {
  return text.split('\n').reduce((joined, line) => {
    const previous = joined.slice(joined.lastIndexOf('\n') + 1).trimEnd()
    const startsMidSentence = /^\s*[\p{Ll}(]/u.test(line)
    const wasWrapped = previous.length >= 60 && !/[.!;:…»]$/.test(previous)
    const isBroken = previous && line.trim() && (startsMidSentence || wasWrapped)

    return `${joined.trimEnd()}${isBroken ? ' ' : '\n'}${line.trimStart()}`
  })
}

// Καθαρίζει emoji και κενές γραμμές. Μια σύντομη παράγραφος που είναι όλη bold γίνεται υπότιτλος.
function cleanBlock(block: PortableTextBlock): PortableTextBlock | null {
  if (block._type !== 'block') return block

  const children = block.children.map((child) =>
    'text' in child ? { ...child, text: joinBrokenLines(stripEmoji(String(child.text))) } : child,
  )
  while (children.length && 'text' in children[0] && !children[0].text.trim()) children.shift()
  while (children.length) {
    const last = children[children.length - 1]
    if (!('text' in last) || last.text.trim()) break
    children.pop()
  }
  if (!children.length) return null

  const first = children[0]
  if ('text' in first) children[0] = { ...first, text: first.text.trimStart() }
  const last = children[children.length - 1]
  if ('text' in last) children[children.length - 1] = { ...last, text: last.text.trimEnd() }

  const text = children.map((child) => ('text' in child ? child.text : '')).join('')
  const allBold = children.every(
    (child) => 'text' in child && (!child.text.trim() || child.marks?.includes('strong')),
  )
  const isHeading =
    block.style === 'normal' && !block.listItem && allBold && text.length <= 100 && !text.endsWith('.')

  return { ...block, children, style: isHeading ? 'h3' : block.style } as PortableTextBlock
}

export function prepareBody(blocks: PortableTextBlock[]): Block[] {
  const result: Block[] = []

  for (let index = 0; index < blocks.length; ) {
    const stats = readStatsTable(blocks, index)
    if (stats) {
      result.push(stats.table)
      index = stats.next
      continue
    }

    const block = cleanBlock(blocks[index])
    if (block) result.push(block)
    index += 1
  }

  return result
}
