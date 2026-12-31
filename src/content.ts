export const SITE = 'https://www.webfabrik.nl'
export const EMAIL = 'maarten@webfabrik.nl'

export type Lang = 'nl' | 'en'

export const PATHS: Record<Lang, string> = { nl: '/', en: '/en/' }

const nl = {
  title: 'WebFabrik: kleine fabriek voor websites en apps',
  description: 'WebFabrik is het bedrijf van Maarten van den Ende. Ik ontwerp en bouw websites en apps, en zorg dat ze daarna blijven draaien.',
  menu: 'Menu',
  navProjects: 'Projecten',
  navWork: 'Werkwijze',
  switchTo: 'English',
  heading: 'Kleine fabriek voor websites en apps',
  intro: 'WebFabrik is het bedrijf van Maarten van den Ende. Ik ontwerp en bouw websites en apps, en zorg dat ze daarna blijven draaien.',
  mail: 'Stuur een mail',
  seeAyllu: 'Bekijk Ayllu',
  picture: 'Een rode fabriek met zaagtanddak. Over een lopende band rollen een telefoon, een website en een tablet naar buiten.',
  aylluHeading: 'Ayllu, voor wie graag buiten sport',
  aylluText: 'Ayllu is mijn eigen sportplatform. Je houdt er ritten, loopjes en wandelingen bij, alleen of met je groep.',
  aylluPoints: [
    'Je activiteiten met kaart, grafieken en records',
    'Routes tekenen op de kaart en meenemen als GPX',
    'Ritten plannen met je groep, met het weer erbij',
  ],
  aylluButton: 'Naar ayllu.nl',
  aylluStatus: 'Nu nog alleen op uitnodiging',
  aylluAlt: 'Scherm van Ayllu met een geplande groepsrit, wie er meegaat en het weer per uur',
  projectsHeading: 'Ook uit deze fabriek',
  jawText: 'De website van een aannemer in Noordwijk. Laat zien wat het bedrijf bouwt, met foto’s van opgeleverd werk en een formulier voor een offerte.',
  jawAlt: 'Voorpagina van jawbouw.nl met het blauwe logo van de aannemer',
  itText: 'De site over mijn andere werk: testautomatisering, CI/CD en cloud. Dat doe ik al ruim vijftien jaar.',
  itAlt: 'Voorpagina van vandenende.it, in de stijl van een oude computerterminal',
  workHeading: 'Van schets tot site die blijft werken',
  steps: [
    { title: 'Eerst een ontwerp', text: 'Je ziet hoe het wordt en leest de echte teksten, voordat er iets gebouwd wordt.' },
    { title: 'Dan bouwen', text: 'Snel, veilig en goed te gebruiken op een telefoon. Je kunt onderweg meekijken en bijsturen.' },
    { title: 'Daarna bijhouden', text: 'Updates, kleine verbeteringen en iemand die je kunt mailen als er iets is.' },
  ],
  contactHeading: 'Iets te maken?',
  contactText: 'Vertel kort wat je zoekt. Je mail komt direct bij mij terecht.',
  company: 'Van den Ende IT, handelend onder de naam WebFabrik',
  kvk: 'KvK 69218161',
  vat: 'Btw-id NL002057064B14',
}

export type Content = typeof nl

const en: Content = {
  title: 'WebFabrik: a small factory for websites and apps',
  description: 'WebFabrik is the company of Maarten van den Ende, in the Netherlands. I design and build websites and apps, and keep them running.',
  menu: 'Menu',
  navProjects: 'Projects',
  navWork: 'How I work',
  switchTo: 'Nederlands',
  heading: 'A small factory for websites and apps',
  intro: 'WebFabrik is the company of Maarten van den Ende, in the Netherlands. I design and build websites and apps, and keep them running.',
  mail: 'Send an email',
  seeAyllu: 'See Ayllu',
  picture: 'A red factory with a sawtooth roof. A phone, a website and a tablet roll out on a conveyor belt.',
  aylluHeading: 'Ayllu, for people who love sport outdoors',
  aylluText: 'Ayllu is my own sports platform. It keeps track of your rides, runs and walks, on your own or with your group.',
  aylluPoints: [
    'Your activities with a map, charts and records',
    'Draw routes on the map and take them along as GPX',
    'Plan rides with your group, weather included',
  ],
  aylluButton: 'Go to ayllu.nl',
  aylluStatus: 'Invitation only for now',
  aylluAlt: 'Ayllu screen with a planned group ride, who is coming and the weather by the hour (in Dutch)',
  projectsHeading: 'Also from this factory',
  jawText: 'The website of a building contractor in Noordwijk. It shows what the company builds, with photos of finished work and a form to request a quote.',
  jawAlt: 'Home page of jawbouw.nl with the blue logo of the contractor',
  itText: 'The site about my other work: test automation, CI/CD and cloud. I have been doing that for over fifteen years.',
  itAlt: 'Home page of vandenende.it, styled like an old computer terminal',
  workHeading: 'From sketch to a site that keeps working',
  steps: [
    { title: 'First a design', text: 'You see what it will look like and read the real copy before anything gets built.' },
    { title: 'Then the build', text: 'Fast, secure and easy to use on a phone. You can follow along and steer as it takes shape.' },
    { title: 'Then the upkeep', text: 'Updates, small improvements and someone to email when something comes up.' },
  ],
  contactHeading: 'Something to build?',
  contactText: 'Tell me briefly what you are looking for. Your email comes straight to me.',
  company: 'Van den Ende IT, trading as WebFabrik',
  kvk: 'Dutch Chamber of Commerce (KvK) 69218161',
  vat: 'VAT ID NL002057064B14',
}

export const CONTENT: Record<Lang, Content> = { nl, en }
