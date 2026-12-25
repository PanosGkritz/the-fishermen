import { StoryHeader, type Entry } from '@/app/components/story'
import { ReadNext, prose } from '@/app/components/ArticleBody'

const article: Entry = {
  _id: 'manual-ofi-analysis',
  _type: 'post',
  title: 'How OFI surprised Greece — and built a team Europe should watch',
  slug: 'ofi',
  excerpt:
    'How a clear football identity, defensive structure and smart recruitment helped OFI build a team capable of competing beyond expectations.',
  section: 'analysis',
  publishedAt: '2026-10-09T12:00:00Z',
}

export default function OFIArticlePage() {
  return (
    <main>
      <article lang="en">
        <StoryHeader
          entry={article}
          photo={{
            src: '/OFI-1.jpg',
            width: 680,
            height: 408,
            alt: 'OFI celebrating with the trophy',
          }}
        />

        <div className={prose}>
          <p>
            OFI&apos;s rise is not simply a story about results. It is a story about
            identity.
          </p>

          <p>
            In modern football, smaller clubs rarely compete with the biggest
            teams by trying to replicate their resources. They compete by
            becoming clearer about who they are.
          </p>
          <h2>
            A team built around an idea
          </h2>

          <p>
            The first thing that stands out about OFI is the consistency of its
            football identity. The team does not rely on isolated moments or
            individual brilliance. Its structure gives players clear
            responsibilities in and out of possession.
          </p>

          <p>
            That clarity becomes particularly important without the ball.
            Defensive distances remain compact, pressure has clear triggers and
            the team understands when to step forward and when to protect space.
          </p>
          <h2>
            Pressing with purpose
          </h2>

          <p>
            Pressing is not simply about running towards the ball. The best
            pressing teams manipulate the opponent&apos;s options before the pressure
            actually arrives.
          </p>

          <p>
            OFI&apos;s structure allows the first defender to influence where the
            opposition can play, while the players behind him close the next
            available options.
          </p>
          <blockquote>
            The real strength of a team is often found in what happens before
            the ball reaches the player we are watching.
          </blockquote>
          <h2>
            Recruitment that fits the football
          </h2>

          <p>
            Recruitment becomes more effective when the club knows exactly what
            it wants from each position.
          </p>

          <p>
            Instead of simply searching for the most talented player available,
            the process starts with the role. What does the player need to do?
            What behaviours are essential? Which weaknesses can the structure
            protect?
          </p>

          <p>
            This is where scouting and tactical analysis become connected.
            Recruitment is no longer a separate department from football
            identity. It becomes part of it.
          </p>
          <h2>
            Why Europe should be watching
          </h2>

          <p>
            OFI&apos;s story is interesting precisely because it offers something
            larger than one successful season.
          </p>

          <p>
            It demonstrates how a club can create competitive advantage through
            clarity: clarity of identity, clarity of roles and clarity in
            recruitment.
          </p>

          <p>
            That is what makes OFI worth watching. Not simply where the team is
            today, but what the underlying model could become tomorrow.
          </p>
        </div>
      </article>

      <ReadNext currentSlug={article.slug} />
    </main>
  )
}
