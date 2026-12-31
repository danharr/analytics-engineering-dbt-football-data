// Hand-written introductions for team pages, keyed by team slug.
// A team only shows an intro if it has an entry here.
export interface TeamIntro {
  intro: string
  findings: string[]
}

export const teamIntros: Record<string, TeamIntro> = {
  leeds: {
    intro: 'Marching on together...West Ham took the 3rd relegation spot many had predicted would be Leeds\' in 2025-26 and Farke\'s team have gone from strength to strength ever since. Could a trip to Europe be on the cards? Time to blow the dust off the passport Leeds fans as they sat in the top 6 at the end of 2026.',
    findings: [
      'Daniel Farke (famous for liking 3 showers a day) is close to exceeding Bielsa\'s time in charge',
      'Could Calvert-Lewin earn a call up to the England squad for the 2028 Euros?',
      'Is there a chance Leeds United could secure a Europa Conference League spot this season?'
    ]
  },
  'manchester-united': {
    intro: 'They are the all-time giants of the Premier League but 2026 was the first year they sat bottom of the league table on Christmas Day. Vital back to back home wins against Nottingham Forest & Sunderland have eased the nerves of many Man Utd fans. The problem Man Utd have had in recent years is a mountain of pressure whenever they make new signings. Even if they somehow were relegated to the Championship they would still dominate the headlines on BBC Sport and the back pages of The Sun and Daily Mirror. The club needs a full rebuild.',
    findings: [
      'Pochettino has his work cut out still in 2027 and will be looking to bolster his defence with some new signings',
      'The 7-0 loss to Liverpool under Ten Hag still stings and is written into history books forever',
      'Does Poch have the staying power to become Man Utd\'s 2nd longest serving manager after Sir Alex Ferguson?'
    ]
  }
}
