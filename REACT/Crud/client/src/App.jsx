import "remixicon/fonts/remixicon.css";
import "animate.css";
import moment from "moment";
import { ToastContainer, toast } from "react-toastify";
import { useEffect, useState } from "react";
import axios from "axios";
axios.defaults.baseURL = "http://localhost:3400";

function App() {
  const [open, setopen] = useState(false);
  const [products, setproducts] = useState([]);
  const [editId, seteditId] = useState(null);

  const productFormModel = {
    title: "",
    price: "",
    discount: "",
  };

  // live Update
  const [update, setupdate] = useState(0);

  const [productform, setproductform] = useState(productFormModel);

  const handleChange = (e) => {
    const input = e.target;
    const name = input.name;
    const value = input.value;

    setproductform({
      ...productform,
      [name]: value,
    });
  };

  const CreateProduct = async (e) => {
    e.preventDefault();
    try {
      // const form = e.target;
      const { data } = await axios.post("/product", productform);
      console.log(data);

      setproductform(productFormModel);
      setopen(false);
      setupdate(update + 1);
      toast.success("Product Created Successfully");
    } catch (err) {
      toast.error(err.response ? err.response.data.message : err.message);
    }
  };

  const fetchProducts = async () => {
    const { data } = await axios.get("/product");
    setproducts(data);
  };

  const getAmount = (item) => {
    const discount = (item.price * item.discount) / 100;
    return item.price - discount;
  };

  const deleteProduct = async (id) => {
    try {
      const { data } = await axios.delete(`/product/${id}`);
      console.log(data);

      setupdate(update + 1);
      toast.error("Product Deleted Successfully");
    } catch (err) {
      toast.error(err.response ? err.response.data.message : err.message);
    }
  };

  const editProductHandler = (item) => {
    seteditId(item._id);
    setopen(true);
    // console.log(item);
    setproductform({
      title: item.title,
      price: item.price,
      discount: item.discount,
    });
  };

  const SaveProduct = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put(`/product/${editId}`, productform);
      console.log(data);

      setproductform(productFormModel);
      setopen(false);
      setupdate(update + 1);
      seteditId(null);
      toast.success("Product Updated Successfully");
    } catch (err) {
      toast.error(err.response ? err.response.data.message : err.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [update]);

  return (
    <div className="bg-gray-200 h-screen flex items-end overflow-hidden">
      <div className="bg-white w-10/12 py-4 mx-auto h-[80%] rounded-t-4xl border-t border-t-32  border-t-rose-600 shadow-xl animate__animated animate__zoomIn space-y-6 overflow-auto">
        <h1 className="text-4xl font-semibold text-center pb-4 border-b border-gray-300 ">
          Product Crud
        </h1>
        <div className="flex justify-end ">
          <button
            className="bg-violet-600 text-white px-4 py-2 rounded mr-4"
            onClick={() => setopen(true)}
          >
            <i className="ri-add-line mr-2"></i>
            New Product
          </button>
        </div>

        <table className="w-full">
          <thead>
            <tr className="bg-rose-600 text-left text-white">
              <th className="py-3 pl-4">S.N</th>
              <th>Product</th>
              <th>Price</th>
              <th>Discount</th>
              <th>Net Price</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item, index) => (
              <tr
                key={index}
                className="border-b border-b-gray-200 text-zinc-600"
              >
                <td className="py-2 pl-4">{index + 1}</td>
                <td>{item.title}</td>
                <td>Rs. {item.price}</td>
                <td>{item.discount}%</td>
                <td>Rs. {getAmount(item).toFixed(2)}</td>
                <td>{moment(item.createdAt).format("MM DD YYYY, hh:mm A")}</td>
                <td>
                  <div className="space-x-3">
                    <button
                      onClick={() => editProductHandler(item)}
                      className="bg-green-100 text-green-600 w-8 h-8 rounded"
                    >
                      <i className="ri-edit-line "></i>
                    </button>
                    <button
                      onClick={() => deleteProduct(item._id)}
                      className="bg-rose-100 text-rose-600 w-8 h-8 rounded"
                    >
                      <i className="ri-delete-bin-2-line"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* // Modal Add Products  */}
        {open && (
          <div className="animate__animated animate__zoomIn w-8/12 p-4 rounded-xl fixed top-1/2 left-1/2 bg-white border-b-gray-200 transform -translate-x-1/2 -translate-y-1/2 shadow-xl py-3 px-4 space-y-4">
            <h1 className="text-lg font-semibold pt-4">
              {editId ? "Update Product" : "Add New Product"}
            </h1>
            <div className="border-b border-b-gray-200 -mx-4" />
            <form
              className="flex flex-col gap-4"
              onSubmit={editId ? SaveProduct : CreateProduct}
            >
              <input
                type="text"
                name="title"
                value={productform.title}
                onChange={handleChange}
                placeholder="Product Name"
                className="w-full border border-gray-200 py-2 px-3"
                required
              />
              <input
                type="number"
                name="price"
                value={productform.price}
                onChange={handleChange}
                placeholder="Price"
                className="w-full  border border-gray-200 py-2 px-3"
                required
              />
              <input
                type="number"
                name="discount"
                value={productform.discount}
                onChange={handleChange}
                placeholder="Discount"
                className="w-full border border-gray-200 py-2 px-3"
                required
              />
              {editId ? (
                <button className="bg-rose-600 text-white px-4 py-2 rounded">
                  Update Product
                </button>
              ) : (
                <button className="bg-indigo-600 text-white px-4 py-2 rounded">
                  Add Product
                </button>
              )}

              <button
                className="absolute top-3 right-3"
                onClick={() => setopen(false)}
              >
                <i className="ri-close-circle-fill"></i>
              </button>
            </form>
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
}

export default App;
