import { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";

import "./AdminDashboard.css";

import {
  FaBell,
  FaBoxOpen,
  FaChartLine,
  FaCheckCircle,
  FaClipboardList,
  FaCog,
  FaLayerGroup,
  FaRupeeSign,
  FaSearch,
  FaShoppingCart,
  FaStore,
  FaTimesCircle,
  FaUsers
} from "react-icons/fa";

import {
  getAdminDashboard,
  updateAdminUserStatus
} from "../../services/adminApi";

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}");
  }
  catch {
    return {};
  }
};

const formatCurrency = (value = 0) => (
  `Rs ${Number(value || 0).toLocaleString("en-IN")}`
);

function AdminDashboard() {
  const storedUser = getStoredUser();

  const [dashboard, setDashboard] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [updatingUserId, setUpdatingUserId] = useState("");

  const [showAllBrandStock, setShowAllBrandStock] = useState(false);

  const [showAllLowStock, setShowAllLowStock] = useState(false);

  const [activeSection, setActiveSection] = useState("dashboard");

  const [searchQuery, setSearchQuery] = useState("");

  const isAdmin = storedUser?.role === "admin";

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);

        setError("");

        const response = await getAdminDashboard();

        setDashboard(response.dashboard || {});
      }
      catch (apiError) {
        setError(
          apiError.response?.data?.message ||
          apiError.message ||
          "Unable to load admin dashboard."
        );
      }
      finally {
        setLoading(false);
      }
    };

    if (isAdmin) {
      loadDashboard();
    }
    else {
      setLoading(false);
    }
  }, [isAdmin]);

  const stats = useMemo(() => {
    const source = dashboard?.stats || {};

    return [
      {
        label: "Total Users",
        value: source.totalUsers || 0,
        icon: <FaUsers />
      },
      {
        label: "Active Users",
        value: source.activeUsers || 0,
        icon: <FaCheckCircle />
      },
      {
        label: "Deactivated",
        value: source.blockedUsers || 0,
        icon: <FaTimesCircle />
      },
      {
        label: "Products",
        value: source.totalProducts || 0,
        icon: <FaBoxOpen />
      },
      {
        label: "Total Stock",
        value: source.totalStock || 0,
        icon: <FaStore />
      },
      {
        label: "Orders",
        value: source.totalOrders || 0,
        icon: <FaShoppingCart />
      },
      {
        label: "Revenue",
        value: formatCurrency(source.totalRevenue || 0),
        icon: <FaRupeeSign />
      },
      {
        label: "Low Stock",
        value: source.lowStockProducts || 0,
        icon: <FaChartLine />
      }
    ];
  }, [dashboard]);

  const brandStockItems = dashboard?.stock?.brandStock || [];

  const lowStockItems = dashboard?.stock?.lowStockProducts || [];

  const dashboardStats = dashboard?.stats || {};

  const categoryStockItems = dashboard?.stock?.categoryStock || [];

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const matchesSearch = (...values) => (

    !normalizedSearch ||

    values.some((value) => (

      String(value || "").toLowerCase().includes(normalizedSearch)

    ))

  );

  const navItems = [
    {
      key: "dashboard",
      label: "Dashboard",
      icon: <FaChartLine />
    },
    {
      key: "products",
      label: "Products",
      icon: <FaBoxOpen />
    },
    {
      key: "orders",
      label: "Orders",
      icon: <FaClipboardList />
    },
    {
      key: "customers",
      label: "Customers",
      icon: <FaUsers />
    },
    {
      key: "stock",
      label: "Stock",
      icon: <FaLayerGroup />
    },
    {
      key: "settings",
      label: "Settings",
      icon: <FaCog />
    }
  ];

  const filteredUsers = (dashboard?.users || []).filter((user) => (

    matchesSearch(
      user.fullName,
      user.email,
      user.role,
      user.isBlocked ? "deactivated blocked inactive" : "active"
    )

  ));

  const filteredBrandStock = brandStockItems.filter((item) => (

    matchesSearch(item.brand, item.totalProducts, item.totalStock, "brand stock products")

  ));

  const filteredLowStock = lowStockItems.filter((product) => (

    matchesSearch(product.name, product.brand, product.category, product.stock, "low stock products")

  ));

  const filteredCategoryStock = categoryStockItems.filter((item) => (

    matchesSearch(item.category, item.totalProducts, item.totalStock, "products category stock")

  ));

  const handleAdminSearch = (event) => {

    const value = event.target.value;

    const searchValue = value.trim().toLowerCase();

    setSearchQuery(value);

    const matchedSection = navItems.find((item) => (

      item.key.includes(searchValue) ||

      item.label.toLowerCase().includes(searchValue)

    ));

    if (matchedSection && searchValue) {

      setActiveSection(matchedSection.key);

      return;

    }

    if (["user", "users", "customer", "customers"].includes(searchValue)) {

      setActiveSection("customers");

      return;

    }

    if (["brand", "brands", "inventory"].includes(searchValue)) {

      setActiveSection("stock");

    }

  };

  const handleStatusChange = async (user, status) => {
    try {
      setUpdatingUserId(user._id);

      const response = await updateAdminUserStatus(user._id, status);

      const updatedUser = response.user;

      const changedToBlocked = !user.isBlocked && updatedUser.isBlocked;

      const changedToActive = user.isBlocked && !updatedUser.isBlocked;

      setDashboard((currentDashboard) => ({
        ...currentDashboard,
        users: (currentDashboard?.users || []).map((item) => (
          item._id === updatedUser._id ? updatedUser : item
        )),
        stats: {
          ...(currentDashboard?.stats || {}),
          activeUsers: (currentDashboard?.stats?.activeUsers || 0) +
            (changedToActive ? 1 : 0) -
            (changedToBlocked ? 1 : 0),
          blockedUsers: (currentDashboard?.stats?.blockedUsers || 0) +
            (changedToBlocked ? 1 : 0) -
            (changedToActive ? 1 : 0)
        }
      }));
    }
    catch (apiError) {
      setError(
        apiError.response?.data?.message ||
        apiError.message ||
        "Unable to update user status."
      );
    }
    finally {
      setUpdatingUserId("");
    }
  };

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <main className="admin-dashboard-page">

        <aside className="admin-seller-sidebar">

          <div className="admin-seller-brand">

            <div className="admin-seller-logo">
              <FaStore />
            </div>

            <div>
              <strong>ShopTalk Seller</strong>
              <span>Admin Console</span>
            </div>

          </div>

          <nav className="admin-seller-nav">

            {navItems.map((item) => (

              <button
                key={item.key}
                type="button"
                className={activeSection === item.key ? "active" : ""}
                onClick={() => setActiveSection(item.key)}
              >
                {item.icon} {item.label}
              </button>

            ))}

          </nav>

        </aside>

        <section className="admin-dashboard-shell">

        <header className="admin-seller-topbar">

          <div className="admin-seller-search">
            <FaSearch />
            <input
              type="text"
              placeholder="Search products, orders, customers..."
              value={searchQuery}
              onChange={handleAdminSearch}
            />
          </div>

          <div className="admin-seller-actions">

            <button type="button" aria-label="Notifications">
              <FaBell />
            </button>

            <div className="admin-seller-profile">
              <span>{storedUser?.fullName?.charAt(0) || "A"}</span>
              <div>
                <strong>{storedUser?.fullName || "Admin"}</strong>
                <small>Store owner</small>
              </div>
            </div>

          </div>

        </header>

        <section className="admin-dashboard-hero">

          <div>

            <span>
              Admin Panel
            </span>

            <h1>
              Store Control Dashboard
            </h1>

            <p>
              Manage users, stock availability, brand inventory, orders, and store performance from one protected admin workspace.
            </p>

          </div>

        </section>

        {loading && (

          <section className="admin-dashboard-state">
            Loading admin dashboard...
          </section>

        )}

        {!loading && error && (

          <section className="admin-dashboard-state admin-dashboard-error">
            {error}
          </section>

        )}

        {!loading && !error && dashboard && activeSection === "dashboard" && (

          <>
            <section className="admin-dashboard-stats">

              {stats.map((item) => (

                <article className="admin-dashboard-stat" key={item.label}>

                  <div>
                    {item.icon}
                  </div>

                  <strong>
                    {item.value}
                  </strong>

                  <span>
                    {item.label}
                  </span>

                </article>

              ))}

            </section>

            <section className="admin-dashboard-grid">

              <article className="admin-dashboard-panel admin-dashboard-users">

                <div className="admin-dashboard-panel-head">

                  <h2>
                    Users
                  </h2>

                  <span>
                    Activate or deactivate accounts
                  </span>

                </div>

                <div className="admin-table-wrap">

                  <table>

                    <thead>

                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>

                    </thead>

                    <tbody>

                      {filteredUsers.map((user) => (

                        <tr key={user._id}>

                          <td>{user.fullName}</td>

                          <td>{user.email}</td>

                          <td>{user.role}</td>

                          <td>
                            <span className={user.isBlocked ? "status-bad" : "status-good"}>
                              {user.isBlocked ? "Deactivated" : "Active"}
                            </span>
                          </td>

                          <td>
                            <div className="admin-user-actions">

                              <button
                                type="button"
                                className="activate"
                                disabled={!user.isBlocked || updatingUserId === user._id}
                                onClick={() => handleStatusChange(user, "active")}
                              >
                                Activate
                              </button>

                              <button
                                type="button"
                                className="deactivate"
                                disabled={user.isBlocked || updatingUserId === user._id}
                                onClick={() => handleStatusChange(user, "blocked")}
                              >
                                Deactivate
                              </button>

                            </div>
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </article>

              <article className="admin-dashboard-panel">

                <div className="admin-dashboard-panel-head">

                  <div>

                    <h2>
                      Brand Stock
                    </h2>

                    <span>
                      Brand wise product availability
                    </span>

                  </div>

                  {filteredBrandStock.length > 4 && (

                    <button
                      type="button"
                      className="admin-panel-action"
                      onClick={() => setShowAllBrandStock((current) => !current)}
                    >
                      {showAllBrandStock ? "Show less" : "View all"}
                    </button>

                  )}

                </div>

                <div className="admin-stock-list">

                  {(showAllBrandStock ? filteredBrandStock : filteredBrandStock.slice(0, 4)).map((item) => (

                    <div className="admin-stock-row" key={item.brand}>

                      <div>
                        <strong>{item.brand}</strong>
                        <span>{item.totalProducts} products</span>
                      </div>

                      <b>{item.totalStock} stock</b>

                    </div>

                  ))}

                </div>

              </article>

              <article className="admin-dashboard-panel">

                <div className="admin-dashboard-panel-head">

                  <div>

                    <h2>
                      Low Stock
                    </h2>

                    <span>
                      Products that need restock
                    </span>

                  </div>

                  {filteredLowStock.length > 4 && (

                    <button
                      type="button"
                      className="admin-panel-action"
                      onClick={() => setShowAllLowStock((current) => !current)}
                    >
                      {showAllLowStock ? "Show less" : "View all"}
                    </button>

                  )}

                </div>

                <div className="admin-stock-list">

                  {(showAllLowStock ? filteredLowStock : filteredLowStock.slice(0, 4)).map((product) => (

                    <div className="admin-stock-row" key={product._id}>

                      <div>
                        <strong>{product.name}</strong>
                        <span>{product.brand} | {product.category}</span>
                      </div>

                      <b>{product.stock} left</b>

                    </div>

                  ))}

                </div>

              </article>

            </section>
          </>

        )}

        {!loading && !error && dashboard && activeSection === "products" && (

          <section className="admin-dashboard-section">

            <div className="admin-dashboard-section-head">
              <h2>Products</h2>
              <p>Product catalog, stock volume, and category coverage.</p>
            </div>

            <div className="admin-dashboard-mini-grid">

              <article><strong>{dashboardStats.totalProducts || 0}</strong><span>Total products</span></article>
              <article><strong>{dashboardStats.totalStock || 0}</strong><span>Total stock</span></article>
              <article><strong>{dashboardStats.lowStockProducts || 0}</strong><span>Low stock alerts</span></article>

            </div>

            <article className="admin-dashboard-panel">

              <div className="admin-dashboard-panel-head">
                <div>
                  <h2>Category Stock</h2>
                  <span>Products grouped by shopping category</span>
                </div>
              </div>

              <div className="admin-stock-list">

                {filteredCategoryStock.map((item) => (

                  <div className="admin-stock-row" key={item.category}>
                    <div>
                      <strong>{item.category}</strong>
                      <span>{item.totalProducts} products</span>
                    </div>
                    <b>{item.totalStock} stock</b>
                  </div>

                ))}

              </div>

            </article>

          </section>

        )}

        {!loading && !error && dashboard && activeSection === "orders" && (

          <section className="admin-dashboard-section">

            <div className="admin-dashboard-section-head">
              <h2>Orders</h2>
              <p>Order performance and payment activity.</p>
            </div>

            <div className="admin-dashboard-mini-grid">

              <article><strong>{dashboardStats.totalOrders || 0}</strong><span>Total orders</span></article>
              <article><strong>{dashboardStats.pendingOrders || 0}</strong><span>Pending orders</span></article>
              <article><strong>{dashboardStats.paidOrders || 0}</strong><span>Paid orders</span></article>
              <article><strong>{formatCurrency(dashboardStats.totalRevenue || 0)}</strong><span>Total revenue</span></article>

            </div>

          </section>

        )}

        {!loading && !error && dashboard && activeSection === "customers" && (

          <section className="admin-dashboard-section">

            <article className="admin-dashboard-panel">

              <div className="admin-dashboard-panel-head">
                <div>
                  <h2>Customers</h2>
                  <span>Activate or deactivate user accounts</span>
                </div>
              </div>

              <div className="admin-table-wrap">

                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user._id}>
                        <td>{user.fullName}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                        <td>
                          <span className={user.isBlocked ? "status-bad" : "status-good"}>
                            {user.isBlocked ? "Deactivated" : "Active"}
                          </span>
                        </td>
                        <td>
                          <div className="admin-user-actions">
                            <button type="button" className="activate" disabled={!user.isBlocked || updatingUserId === user._id} onClick={() => handleStatusChange(user, "active")}>Activate</button>
                            <button type="button" className="deactivate" disabled={user.isBlocked || updatingUserId === user._id} onClick={() => handleStatusChange(user, "blocked")}>Deactivate</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

              </div>

            </article>

          </section>

        )}

        {!loading && !error && dashboard && activeSection === "stock" && (

          <section className="admin-dashboard-grid">

            <article className="admin-dashboard-panel">

              <div className="admin-dashboard-panel-head">
                <div>
                  <h2>Brand Stock</h2>
                  <span>Brand wise product availability</span>
                </div>
              </div>

              <div className="admin-stock-list">
                {filteredBrandStock.map((item) => (
                  <div className="admin-stock-row" key={item.brand}>
                    <div><strong>{item.brand}</strong><span>{item.totalProducts} products</span></div>
                    <b>{item.totalStock} stock</b>
                  </div>
                ))}
              </div>

            </article>

            <article className="admin-dashboard-panel">

              <div className="admin-dashboard-panel-head">
                <div>
                  <h2>Low Stock</h2>
                  <span>Products that need restock</span>
                </div>
              </div>

              <div className="admin-stock-list">
                {filteredLowStock.map((product) => (
                  <div className="admin-stock-row" key={product._id}>
                    <div><strong>{product.name}</strong><span>{product.brand} | {product.category}</span></div>
                    <b>{product.stock} left</b>
                  </div>
                ))}
              </div>

            </article>

          </section>

        )}

        {!loading && !error && dashboard && activeSection === "settings" && (

          <section className="admin-dashboard-section">

            <div className="admin-dashboard-section-head">
              <h2>Settings</h2>
              <p>Admin account and store control status.</p>
            </div>

            <div className="admin-dashboard-setting-list">
              <div><strong>Admin</strong><span>{storedUser?.fullName || "Admin"}</span></div>
              <div><strong>Email</strong><span>{storedUser?.email || "Not available"}</span></div>
              <div><strong>Role</strong><span>{storedUser?.role || "admin"}</span></div>
              <div><strong>Access</strong><span>Protected admin workspace</span></div>
            </div>

          </section>

        )}

        </section>

      </main>
    </>
  );
}

export default AdminDashboard;
