import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/lib/site'

export function HomePage() {
  return <div className="home">
    <Image className="home-picture" src="/images/home/moller-apparatus.jpg" alt="Computer model of the MOLLER apparatus: electrons fly from the target through the magnets to the ring of detectors" width={1920} height={864} sizes="(max-width: 800px) 100vw, calc(100vw - 270px)" preload />
    <section className="home-intro">
      <div>
        <h1>{site.title}</h1>
        <p>We designed and built <Link href="/research/showermax">ShowerMax</Link>, a detector for the <Link href="/research/moller">MOLLER experiment</Link> at Jefferson Lab.</p>
        <p>ShowerMax is finished, and MOLLER is getting ready for commissioning: switching on each part and checking that it works before the measurement begins.</p>
      </div>
      <div>
        <h2>New to the lab?</h2>
        <p>Start with the <Link href="/tutorials/terminal">Terminal tutorial</Link>, then work down the list. The tutorials introduce the software and hardware you will be using. Getting good at them takes time and practice.</p>
      </div>
    </section>
    <section className="home-films">
      <h2>Films</h2>
      <ul>{site.films.map(film => <li key={film.id}><Link href={`${film.page}#${film.id}`}>
        <Image src={`/videos/${film.id}.jpg`} alt="" width={1920} height={1080} sizes="(max-width: 800px) 50vw, 33vw" />
        <strong>{film.name}</strong><span>{film.title}, {film.length}</span>
      </Link></li>)}</ul>
    </section>
  </div>
}
