const ItemColor = ({ color, borrarColor }) => {
  return (
    <div className="border border-gray-700 rounded-lg p-6 text-center bg-gray-900">
      
      <p className="mb-4">{color}</p>

      <div
        className="w-20 h-20 mx-auto mb-4 rounded"
        style={{ backgroundColor: color }}
      ></div>

      <button
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        onClick={() => borrarColor(color)}
      >
        Borrar
      </button>
    </div>
  );
};

export default ItemColor;