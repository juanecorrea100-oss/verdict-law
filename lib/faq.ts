export const faqGroups: { label: string; items: string[][] }[] = [
  { label: 'Cost', items: [
    ['I can\'t afford a lawyer. How much will this cost me?', 'Nothing upfront. We work on contingency: our fee is a percentage of what we recover for you (33.3% if settled before a lawsuit, 40% if a lawsuit is filed). No hourly fees, no retainers, no surprise bills.'],
    ['What happens if we lose?', 'You owe us no attorney fees. That\'s our No-Win, No-Fee Promise. How case expenses are handled is explained clearly in your written agreement before you sign anything.'],
    ['Is the case review really free?', 'Yes. No cost and no obligation. You\'ll get an honest opinion about your case within 24 hours, even if we\'re not the right fit.'],
  ]},
  { label: 'Your case', items: [
    ['Is my case even worth it? My injuries don\'t seem that serious.', 'Many injuries, like whiplash or back and neck damage, get worse weeks after an accident. Medical bills, lost wages and pain add up quickly. A free review is the only way to know what your case is really worth.'],
    ['The insurance company already offered me money. Should I accept it?', 'Not before talking to a lawyer. First offers are often far below what a case is worth, and once you accept, you usually can\'t ask for more. Let us review the offer first, for free.'],
    ['The accident was partly my fault. Can I still get compensation?', 'Often, yes. Texas follows a modified comparative fault rule: you can still recover compensation as long as you are not more than 50% responsible.'],
    ['Is it too late to file a claim?', 'In Texas, you generally have two years from the date of the accident to file a personal injury lawsuit, but evidence disappears fast. The sooner we start, the stronger your case.'],
  ]},
  { label: 'The process', items: [
    ['How long will my case take?', 'Many cases settle within a few months; more complex cases can take a year or longer. We\'ll give you a realistic timeline in your free review and send you weekly updates.'],
    ['Will I have to go to court?', 'Most cases settle without going to trial. If the insurance company refuses to pay fairly, Ethan is ready to take your case to court, and you\'ll be prepared every step of the way.'],
    ['I\'m still getting medical treatment. Should I wait to call?', 'No. Calling early protects your evidence and your rights. We can also help you get treatment, even if you don\'t have health insurance.'],
  ]},
  { label: 'Trust', items: [
    ['Will I actually talk to my lawyer, or just an assistant?', 'You\'ll talk to Ethan. He personally handles every case and gives clients his direct cell phone number.'],
    ['Why should I choose Calloway Injury Law over a big firm?', '14 years of experience, 600+ clients represented, a 90% success rate and personal attention a big firm can\'t offer. You\'re a client, not a case number.'],
    ['Do you speak Spanish?', 'Yes. Our team includes Spanish-speaking staff. Hablamos español.'],
  ]},
]

const homeQuestions = [
  'I can\'t afford a lawyer. How much will this cost me?',
  'Is my case even worth it? My injuries don\'t seem that serious.',
  'The insurance company already offered me money. Should I accept it?',
  'The accident was partly my fault. Can I still get compensation?',
  'Is it too late to file a claim?',
  'How long will my case take?',
]
const all = faqGroups.flatMap((group) => group.items)
export const homeFaq = homeQuestions.map((q) => all.find(([question]) => question === q)!)
