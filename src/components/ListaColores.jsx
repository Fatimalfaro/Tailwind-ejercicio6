import ItemColor from "./ItemColor";

const ListaColores = ({ colores, borrarColor }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {colores.map((item, index) => (
        <ItemColor
          key={index}
          color={item}
          borrarColor={borrarColor}
        />
      ))}
    </div>
  );
};

export default ListaColores;