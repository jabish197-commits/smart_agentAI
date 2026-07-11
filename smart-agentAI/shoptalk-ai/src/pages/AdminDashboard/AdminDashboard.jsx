import { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";

import "./AdminDashboard.css";

import {
  FaBoxOpen,
  FaChartLine,
  FaCheckCircle,
  FaRupeeSign,
  FaShoppingCart,
  FaStore,
  FaTimesCircle,
  FaUsers
} from "react-icons/fa";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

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
      <Navbar />

      <main className="admin-dashboard-page">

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

        {!loading && !error && dashboard && (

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

                      {(dashboard.users || []).map((user) => (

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

                  <h2>
                    Brand Stock
                  </h2>

                  <span>
                    Brand wise product availability
                  </span>

                </div>

                <div className="admin-stock-list">

                  {(dashboard.stock?.brandStock || []).map((item) => (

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

                  <h2>
                    Low Stock
                  </h2>

                  <span>
                    Products that need restock
                  </span>

                </div>

                <div className="admin-stock-list">

                  {(dashboard.stock?.lowStockProducts || []).map((product) => (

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

      </main>

      <Footer />
    </>
  );
}

export default AdminDashboard;
