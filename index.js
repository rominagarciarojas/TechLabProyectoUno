
async function obtenerProductos() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    console.log("Lista de productos:", data);
  } catch (error) {
    console.error("Error al obtener productos:", error);
  }
}

async function obtenerProducto(id) {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    const data = await response.json();
    console.log(`Producto con id ${id}:`, data);
  } catch (error) {
    console.error("Error al obtener producto:", error);
  }
}

async function agregarProducto(title, price, category) {
  try {
    const producto = {
      title,
      price: Number(price),
      category,
      description: "producto agregado",
      image: "https://picsum.photos/150",
    };

    const response = await fetch("https://fakestoreapi.com/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(producto),
    });

    const data = await response.json();
    console.log("Producto agregado:", data);
  } catch (error) {
    console.error("Error al agregar producto:", error);
  }
}

async function eliminarProducto(id) {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
      method: "DELETE",
    });
    const data = await response.json();
    console.log("Producto eliminado:", data);
  } catch (error) {
    console.error("Error al eliminar producto:", error);
  }
}


// COMANDOS DESDE TERMINAL

const [,, method, resource, ...params] = process.argv;

async function techLab() {
  if (!method || !resource) {
    console.log("Indicar un método y recurso. Ejemplo: npm run start GET products");
    return;
  }

  // --- GET ---
  if (method === "GET") {
    if (resource === "products") {
      await obtenerProductos();
      return;
    }

    if (resource.startsWith("products/")) {
      const id = resource.split("/")[1];
      await obtenerProducto(id);
      return;
    }
  }

  // --- POST ---
  if (method === "POST" && resource === "products") {
    const [title, price, category] = params;
    if (!title || !price || !category) {
      console.log("Indicar: title, price y category");
      return;
    }
    await agregarProducto(title, price, category);
    return;
  }

  // --- DELETE ---
  if (method === "DELETE" && resource.startsWith("products/")) {
    const id = resource.split("/")[1];
    await eliminarProducto(id);
    return;
  }

  console.log("Comando no reconocido");
}

techLab();
