export const DEFAULT_REVIEW = {
  status: 'reviewed',
  reviewedDate: '2026-12-01',
  guidelineVersion: 'AHA 2025 / IFRC 2020 / WHO / NHS',
  sources: [
    'American Heart Association (AHA) First Aid Guidelines',
    'International Federation of Red Cross and Red Crescent Societies (IFRC)',
    'World Health Organization (WHO) Emergency Care',
    'UK National Health Service (NHS) First Aid'
  ]
};

export function makeGuide({
  id,
  categoryId,
  title,
  summary,
  severity = 'urgent',
  ageGroup = 'all',
  keywords = [],
  warningSigns,
  doThisNow,
  steps,
  whatNotToDo,
  whenToCall,
  aftercare,
  review = DEFAULT_REVIEW
}) {
  return {
    id,
    categoryId,
    title,
    summary,
    severity,
    ageGroup,
    keywords,
    warningSigns,
    doThisNow,
    steps,
    whatNotToDo,
    whenToCall,
    aftercare,
    review
  };
}
