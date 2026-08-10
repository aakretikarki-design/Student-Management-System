interface SearchBarProp{
    search:string,
    setSearch: (value:string)=> void;
    onSearch:()=> void;

}

function SearchBar({search, setSearch, onSearch}:SearchBarProp){
    return(
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <input 
                type="text"
                id="search"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                placeholder="Search by name, ID, email..."
                className="min-w-55 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <button 
                onClick={onSearch}
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
                Search
            </button>
        </div>
    )
}
export default SearchBar;