const Footer = () => {
    return (
        <footer className="bg-blue-600 py-6 text-center">
        <p className="text-sm">
          Todos los derechos reservados
        </p>
        <p className="my-2">&copy; {new Date().getFullYear()} | Desarrollado por <a href="#" >Fátima Alfaro</a></p>
        <p className="text-xs">Realizado con React & Tailwind CSS v4</p>
      </footer>
    );
};

export default Footer;