const computeScore = (item) => {
  const d = Number(item.D ?? item.domain ?? 0);
  const e = Number(item.E ?? item.expertise ?? 0);
  const r = Number(item.R ?? item.readiness ?? 0);
  const t = Number(item.T ?? item.timeline ?? 0);

  const score = 0.4 * d + 0.3 * e + 0.2 * r + 0.1 * t;
  return Number(score.toFixed(2));
};

const matchCandidates = (req, res) => {
  const { candidates = [] } = req.body;
  if (!Array.isArray(candidates) || candidates.length === 0) {
    return res.status(400).json({ message: 'Provide a non-empty candidates array' });
  }

  const ranked = candidates
    .map((candidate) => ({
      ...candidate,
      matchScore: computeScore(candidate),
    }))
    .sort((a, b) => b.matchScore - a.matchScore);

  return res.json({ matches: ranked });
};

module.exports = { matchCandidates };