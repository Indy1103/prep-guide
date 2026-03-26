import { coverageRows } from "@/data/prepGuide";

export function CoverageTable() {
  return (
    <div className="overflow-x-auto rounded-[1.7rem] border border-white/70 bg-white/85 p-3 shadow-bloom backdrop-blur-sm sm:p-4">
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
  );
}
