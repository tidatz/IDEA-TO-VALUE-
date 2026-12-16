export function summarizeEvidenceReviews(evidenceId,reviews){
 const entries=reviews.filter(review=>review.evidence_id===evidenceId)
  .sort((a,b)=>String(b.created_at??'').localeCompare(String(a.created_at??''))||String(a.id??'').localeCompare(String(b.id??'')));
 const status=entries.some(review=>review.status==='approved')?'approved':entries.some(review=>review.status==='revise')?'revise':'pending';
 return {status,entries};
}
