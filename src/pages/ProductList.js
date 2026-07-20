import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State quản lý dữ liệu của Form "Add Product"
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    currentPrice: "",
    image: "laptop1.png", // Tạm thời set cứng một ảnh mặc định
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios
      .get("http://localhost:5000/products")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Không thể tải dữ liệu từ API.");
        setLoading(false);
      });
  };

  // Xử lý khi người dùng gõ vào các ô input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct({ ...newProduct, [name]: value });
  };

  // Hàm gọi API thêm sản phẩm mới
  const handleAddProduct = (e) => {
    e.preventDefault(); // Ngăn trình duyệt reload lại trang khi submit
    axios
      .post("http://localhost:5000/products", newProduct)
      .then((response) => {
        // Cập nhật state danh sách ngay lập tức để UI hiển thị sản phẩm mới
        setProducts([...products, response.data]);
        // Xóa rỗng các ô input sau khi thêm thành công
        setNewProduct({
          name: "",
          description: "",
          price: "",
          currentPrice: "",
          image: "laptop1.png",
        });
      })
      .catch((err) => alert("Lỗi khi thêm sản phẩm!"));
  };

  // Hàm gọi API xóa sản phẩm
  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      axios
        .delete(`http://localhost:5000/products/${id}`)
        .then(() => {
          // Lọc bỏ sản phẩm đã xóa khỏi state để UI cập nhật
          setProducts(products.filter((product) => product.id !== id));
        })
        .catch((err) => alert("Lỗi khi xóa sản phẩm!"));
    }
  };

  if (loading)
    return <div className="text-center mt-5">Đang tải dữ liệu...</div>;
  if (error)
    return <div className="alert alert-danger text-center mt-5">{error}</div>;

  return (
    <div>
      {/* --- KHU VỰC 1: FORM THÊM SẢN PHẨM --- */}
      <div className="card mb-4 bg-dark text-white border-0 shadow">
        <div className="card-header text-center fw-bold fs-5 border-bottom border-secondary">
          Add Product
        </div>
        <div className="card-body">
          <form onSubmit={handleAddProduct}>
            <div className="row mb-3 align-items-center">
              <div className="col-md-2 text-md-end">Name:</div>
              <div className="col-md-10">
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={newProduct.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="row mb-3 align-items-center">
              <div className="col-md-2 text-md-end">Description:</div>
              <div className="col-md-10">
                <input
                  type="text"
                  className="form-control"
                  name="description"
                  value={newProduct.description}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="row mb-3 align-items-center">
              <div className="col-md-2 text-md-end">Price:</div>
              <div className="col-md-10">
                <input
                  type="text"
                  className="form-control"
                  name="price"
                  value={newProduct.price}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="row mb-3 align-items-center">
              <div className="col-md-2 text-md-end">Current Price:</div>
              <div className="col-md-10">
                <input
                  type="text"
                  className="form-control"
                  name="currentPrice"
                  value={newProduct.currentPrice}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="text-center mt-4">
              <button type="submit" className="btn btn-primary px-4">
                Add Product
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* --- KHU VỰC 2: BẢNG DANH SÁCH SẢN PHẨM --- */}
      <div className="card border-0 shadow">
        <div className="card-header bg-dark text-white text-center fw-bold fs-5">
          Product List
        </div>
        <div className="card-body p-0 table-responsive">
          {products.length === 0 ? (
            <div className="alert alert-warning m-3 text-center">
              No products found.
            </div>
          ) : (
            <table className="table table-bordered table-hover mb-0 align-middle text-center">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th style={{ width: "40%" }}>Description</th>
                  <th>Price</th>
                  <th>Current Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => (
                  <tr key={product.id}>
                    <td>{index + 1}</td>
                    <td className="text-start fw-semibold">{product.name}</td>
                    <td className="text-start text-muted small">
                      {product.description}
                    </td>
                    <td>
                      <span className="text-decoration-line-through text-muted">
                        {product.price} đ
                      </span>
                    </td>
                    <td>
                      <span className="fw-bold">{product.currentPrice} đ</span>
                    </td>
                    <td>
                      <div className="d-flex flex-column gap-2 px-2">
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(product.id)}
                        >
                          Delete
                        </button>
                        {/* Nút Edit này sẽ chuyển hướng sang trang Chi tiết (Activity 3) */}
                        <Link
                          to={`/products/${product.id}`}
                          className="btn btn-danger btn-sm"
                        >
                          Edit
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
