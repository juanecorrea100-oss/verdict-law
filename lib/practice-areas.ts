export type PracticeArea = {
  slug: string
  title: string
  singular: string
  summary: string
  intro: string
  sections: { heading: string; paragraphs: string[] }[]
  checklist: string[]
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: 'car-accidents',
    title: 'Car Accidents',
    singular: 'Car Accident',
    summary: 'A crash can upend your routine and your finances. We handle the insurer, investigation and claim while you focus on healing.',
    intro: 'After a crash, the insurance company starts working on its side of the case right away. Here is how we work on yours.',
    sections: [
      { heading: 'Who can be responsible', paragraphs: ['Texas is an at-fault state, so the driver who caused the crash is generally responsible for the harm. Depending on what happened, an employer, a vehicle owner or your own uninsured motorist coverage may also come into play.', 'Being partly at fault does not automatically end your claim. You can still recover as long as you are not more than 50% responsible, although your compensation is reduced by your share of fault.'] },
      { heading: 'What a claim can cover', paragraphs: ['A claim can include medical bills, future treatment, lost wages, reduced earning ability, vehicle damage, and pain and suffering. What applies to you depends on your injuries and the evidence.'] },
      { heading: 'How long you have', paragraphs: ['In Texas, you generally have two years from the date of the accident to file a lawsuit. Photos, video and witness memories fade much sooner, so it helps to start early.'] },
    ],
    checklist: ['See a doctor, even if you feel fine', 'Photograph the vehicles, the road and your injuries', 'Get names and numbers from witnesses', 'Ask for the police report number', 'Talk to a lawyer before accepting an offer'],
  },
  {
    slug: 'truck-accidents',
    title: 'Truck Accidents',
    singular: 'Truck Accident',
    summary: 'Commercial vehicle cases call for fast evidence gathering and experienced, thorough investigation.',
    intro: 'A crash with a commercial truck is not just a bigger car accident. There are more companies, more rules and more evidence involved.',
    sections: [
      { heading: 'Why these cases are different', paragraphs: ['Trucking companies must follow federal safety rules on driver hours, maintenance and inspections. When a rule was broken, the records can show it.', 'More than one company may share responsibility, including the driver, the carrier, the company that loaded the cargo or a maintenance contractor.'] },
      { heading: 'Evidence that can disappear', paragraphs: ['Electronic driving logs, engine data and dashcam video may only be kept for a limited time. One of our first steps is to ask the companies involved, in writing, to preserve them.'] },
      { heading: 'What a claim can cover', paragraphs: ['Truck crashes often cause serious injuries. A claim can include current and future medical care, lost income, long-term disability, and pain and suffering.'] },
    ],
    checklist: ['Get medical care right away', 'Note the company name and the truck’s DOT number', 'Photograph the truck, trailer and scene', 'Do not give the carrier’s insurer a recorded statement before getting advice', 'Contact a lawyer quickly so evidence can be preserved'],
  },
  {
    slug: 'workplace-injuries',
    title: 'Workplace Injuries',
    singular: 'Workplace Injury',
    summary: 'When a workplace injury affects your future, we help you understand your options and pursue the recovery you may be owed.',
    intro: 'Texas treats workplace injuries differently from most states. Your options depend on your employer’s coverage and on who caused the accident.',
    sections: [
      { heading: 'Does your employer have workers’ compensation?', paragraphs: ['Most private employers in Texas can choose whether to carry workers’ compensation insurance. If yours does, benefits usually come through that system, whoever was at fault.', 'If your employer does not carry it, you may be able to bring a claim against the company directly for negligence.'] },
      { heading: 'When someone else is responsible', paragraphs: ['Sometimes another company caused the injury, such as a contractor, a property owner or an equipment manufacturer. In that situation you may have a separate claim against them, even if you receive workers’ compensation.'] },
      { heading: 'Deadlines are shorter than you think', paragraphs: ['For workers’ compensation, you generally need to tell your employer within 30 days of the injury. Waiting can put your benefits at risk.'] },
    ],
    checklist: ['Report the injury to your employer in writing', 'Get medical care and say it happened at work', 'Keep copies of every form and message', 'Photograph the equipment or area involved', 'Get advice before signing anything'],
  },
]
