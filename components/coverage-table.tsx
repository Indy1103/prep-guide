import { coverageRows } from "@/data/prepGuide";

export function CoverageTable() {
  return (
    <>
      <div className="md:hidden space-y-4">
        {coverageRows.map((row) => (
          <article
            key={row.place}
            className="rounded-[1.6rem] border border-white/70 bg-white/88 p-5 shadow-bloom backdrop-blur-sm"
          >
            <h3 className="rounded-[1rem] bg-rosewood px-4 py-3 text-lg font-bold text-white">
              {row.place}
            </h3>
            <dl className="mt-4 space-y-4 text-[0.98rem] leading-7 text-ink/95">
              <div>
                <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-rosewood/75">
                  Specific Eligibility
                </dt>
                <dd className="mt-1">{row.eligibility}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-rosewood/75">
                  Restrictions
                </dt>
                <dd className="mt-1">{row.restrictions}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-rosewood/75">
                  Cost
                </dt>
                <dd className="mt-1 font-semibold text-rosewood">{row.cost}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-[1.7rem] border border-white/70 bg-white/85 p-3 shadow-bloom backdrop-blur-sm md:block md:p-4">
        <table className="coverage-table">
          <thead>
            <tr>
              <th scope="col">Place</th>
              <th scope="col">Specific Eligibility</th>
              <th scope="col">Restrictions</th>
              <th scope="col">Cost</th>
            </tr>
          </thead>
          <tbody className="bg-white text-[0.98rem] leading-7 text-ink/95">
            {coverageRows.map((row) => (
              <tr key={row.place}>
                <td>{row.place}</td>
                <td>{row.eligibility}</td>
                <td>{row.restrictions}</td>
                <td>{row.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
