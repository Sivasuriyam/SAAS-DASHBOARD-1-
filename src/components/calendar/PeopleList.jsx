import Avatar from "../ui/Avatar";
import SearchInput from "../ui/SearchInput";

export default function PeopleList({ people, query, onQueryChange }) {
  return (
    <div>
      <h4 className="text-sm font-bold text-ink-900 mb-3">People</h4>
      <SearchInput value={query} onChange={onQueryChange} placeholder="Search for people" className="mb-4" />
      <div className="space-y-3">
        {people.map((p) => (
          <div key={p.id} className="flex items-center gap-3">
            <Avatar src={p.avatar} name={p.name} size={36} />
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink-900 truncate">{p.name}</p>
              <p className="text-xs text-ink-400 truncate">{p.email}</p>
            </div>
          </div>
        ))}
        {people.length === 0 && <p className="text-xs text-ink-400">No people found.</p>}
      </div>
    </div>
  );
}
