export default function InputSocios({ search, setSearch, status, setStatus }) {
  return (
    <>
      <input
        type="search"
        name="apellido"
        placeholder="Buscar socio"
        value={search}
        onChange={setSearch}
        className="border-2 border-gray-300 rounded-md p-2 w-[600px] h-[50px] bg-white mr-2 mb-5"
      />
      <select
        name="status"
        id="status"
        value={status}
        onChange={setStatus}
        className="border-2 border-gray-300 rounded-md p-2 w-[200px] h-[50px] bg-white"
      >
        <option value="">Todos</option>
        <option value="ACT">Activo</option>
        <option value="BAJ">Inactivo</option>
      </select>
    </>
  );
}
