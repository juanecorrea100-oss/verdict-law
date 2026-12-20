export type IncludedTopic = {
  slug: string
  card: string
  title: string
  description: string
  intro: string
  sections: { heading: string; paragraphs: string[] }[]
  checklistTitle: string
  checklist: string[]
}

export const includedTopics: IncludedTopic[] = [
  {
    slug: 'accident-investigation',
    card: 'Full accident investigation',
    title: 'How we investigate your accident',
    description: 'What we collect after an accident, why timing matters and how evidence affects what your case is worth.',
    intro: 'Insurance companies pay for what can be proven. Our first job is to find that proof before it disappears.',
    sections: [
      { heading: 'What we collect', paragraphs: ['We start with the police report, photos of the scene and the vehicles, and the names of anyone who saw what happened. Then we look for what most people cannot get on their own, such as security camera footage or vehicle data.', 'When a case needs it, we bring in specialists who can explain how the accident happened.'] },
      { heading: 'Why the first days matter', paragraphs: ['Security video is often recorded over. Cars get repaired or sold. Witnesses move on and forget details. The sooner we know about your accident, the more we can save.', 'One of our first steps is to send written requests asking people and companies to keep the evidence they have.'] },
      { heading: 'How it helps your case', paragraphs: ['Good evidence answers two questions: who was responsible, and how much the accident cost you. When both answers are clear, it is harder for an insurer to blame you or make a low offer.'] },
    ],
    checklistTitle: 'What to save now',
    checklist: ['Photos and videos from the scene', 'The police report number', 'Names and phone numbers of witnesses', 'Damaged clothing or belongings', 'Any dashcam or phone video'],
  },
  {
    slug: 'insurance-negotiations',
    card: 'All talks with the insurance company',
    title: 'We deal with the insurance company for you',
    description: 'What insurance adjusters ask for, what to be careful with and how we negotiate your claim.',
    intro: 'The adjuster may be friendly, but they work for the insurance company. Once you hire us, they talk to us instead of you.',
    sections: [
      { heading: 'What changes when we step in', paragraphs: ['We tell the insurers that we represent you and take over the calls, letters and paperwork. You can stop worrying about saying the wrong thing while you are in pain or on medication.'] },
      { heading: 'Be careful with early offers', paragraphs: ['A quick offer can arrive before you know how serious your injuries are. Accepting it usually means signing a release, and after that you generally cannot ask for more, even if you need more treatment.', 'The other driver’s insurer may also ask for a recorded statement. Talk to a lawyer before you agree to one.'] },
      { heading: 'How we negotiate', paragraphs: ['We wait until we understand your injuries and their cost. Then we send a demand with the evidence behind it and answer the insurer’s arguments. We explain every offer to you in plain words, and the decision to accept is always yours.'] },
    ],
    checklistTitle: 'If the insurer calls you',
    checklist: ['Write down the adjuster’s name and claim number', 'Do not guess about speed, fault or injuries', 'Do not sign a release or authorization yet', 'Keep every letter and message', 'Tell them your lawyer will be in touch'],
  },
  {
    slug: 'direct-access-to-your-attorney',
    card: 'Ethan’s cell number',
    title: 'You get Ethan’s cell number',
    description: 'How communication works at Calloway Injury Law: direct access to your attorney and weekly updates.',
    intro: 'Many people only meet their lawyer once. Here, the person who takes your case is the person who answers your questions.',
    sections: [
      { heading: 'One attorney from start to finish', paragraphs: ['Ethan handles your case personally, from the first conversation to the resolution. You do not have to tell your story again to someone new each time you call.'] },
      { heading: 'Weekly updates, even when it is quiet', paragraphs: ['Some weeks a case moves fast. Other weeks we are waiting for records or for an answer from the insurer. Either way, you hear from us every week, so you always know where things stand.'] },
      { heading: 'When to reach out', paragraphs: ['Call or text when something changes: a new diagnosis, a letter you do not understand, a call from an adjuster or a problem at work because of your injury. Small details can matter, so it is better to ask.', 'Our team also includes Spanish-speaking staff. Hablamos español.'] },
    ],
    checklistTitle: 'Good reasons to call',
    checklist: ['An insurer contacted you', 'You received a bill or a legal letter', 'Your doctor changed your treatment', 'You are missing more work', 'You simply have a question'],
  },
  {
    slug: 'medical-records-and-bills',
    card: 'Medical records and bills',
    title: 'We organize your medical records and bills',
    description: 'Why medical records matter in an injury claim, what to do with the bills and how we help you get treatment.',
    intro: 'Your medical records tell the story of your injury. We collect them, put them in order and use them to show what the accident really cost you.',
    sections: [
      { heading: 'Why the records matter', paragraphs: ['Insurers compare what you say with what your records say. Gaps in treatment or missing documents give them a reason to argue that you were not badly hurt, or that something else caused the injury.'] },
      { heading: 'What to do with the bills', paragraphs: ['Send them to us as they arrive. We keep a running total, check them against your treatment and include them in your claim. Keep receipts for medicine, travel to appointments and equipment too.', 'If a health insurer or provider has a right to be repaid from your settlement, we review that amount and try to reduce it when possible.'] },
      { heading: 'If you do not have health insurance', paragraphs: ['Do not skip care because of cost. Some providers agree to treat injured patients and wait to be paid until the case ends. We can help you look at your options.'] },
    ],
    checklistTitle: 'Keep these together',
    checklist: ['Hospital and clinic bills', 'Prescriptions and receipts', 'Doctor’s notes about work limits', 'Dates of every appointment', 'A short journal of pain and daily limits'],
  },
  {
    slug: 'trial-representation',
    card: 'Trial representation, if needed',
    title: 'Ready for trial, if it comes to that',
    description: 'When an injury case goes to court in Texas, what each stage looks like and what we do to prepare you.',
    intro: 'Most cases settle. When an insurer refuses to be fair, we are prepared to take your case to court.',
    sections: [
      { heading: 'When a lawsuit makes sense', paragraphs: ['We may recommend filing when the insurer denies responsibility, disputes your injuries or will not make a fair offer. We explain the risks and the likely timeline first, and you make the final decision.', 'In Texas, you generally have two years from the date of the accident to file, so this conversation should not wait too long.'] },
      { heading: 'What happens after we file', paragraphs: ['Both sides exchange documents and answer questions under oath. Many cases go to mediation, where a neutral person helps the two sides look for an agreement. A case can still settle at any point before a verdict.'] },
      { heading: 'What it means for you', paragraphs: ['Ethan prepares you for every step, including any testimony. If a lawsuit is filed, our fee is 40% of the recovery instead of 33.3%. You still owe us no fee if we do not win.'] },
    ],
    checklistTitle: 'How to help your case',
    checklist: ['Keep going to your medical appointments', 'Avoid posting about the accident online', 'Save every document you receive', 'Tell us about past injuries', 'Ask us anything you do not understand'],
  },
]
