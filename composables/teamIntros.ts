// Hand-written introductions for team pages, keyed by team slug.
// A team only shows an intro if it has an entry here.
export interface TeamIntro {
  intro: string
  findings: string[]
}

export const teamIntros: Record<string, TeamIntro> = {
  leeds: {
    intro: '[PLACEHOLDER: written introduction for Leeds United, 150–250 words]',
    findings: [
      '[PLACEHOLDER: finding 1 for Leeds United]',
      '[PLACEHOLDER: finding 2 for Leeds United]',
      '[PLACEHOLDER: finding 3 for Leeds United]'
    ]
  },
  'manchester-united': {
    intro: '[PLACEHOLDER: written introduction for Manchester United, 150–250 words]',
    findings: [
      '[PLACEHOLDER: finding 1 for Manchester United]',
      '[PLACEHOLDER: finding 2 for Manchester United]',
      '[PLACEHOLDER: finding 3 for Manchester United]'
    ]
  }
}
