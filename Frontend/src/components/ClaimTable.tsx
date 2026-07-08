import type { ClaimRow } from "../utils/claims";

type ClaimTableProps = {
  claims: ClaimRow[];
};

export function ClaimTable({ claims }: ClaimTableProps) {
  if (claims.length === 0) {
    return <p className="empty-state">No ID token claims are available yet.</p>;
  }

  return (
    <div className="claim-table-wrapper">
      <table className="claim-table">
        <thead>
          <tr>
            <th scope="col">Claim</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {claims.map((claim) => (
            <tr key={claim.name}>
              <td>{claim.name}</td>
              <td>{claim.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
