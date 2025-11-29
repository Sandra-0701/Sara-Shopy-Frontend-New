import { useState, useEffect } from "react";
import { FiEdit2, FiTrash2, FiCheck, FiX } from "react-icons/fi";

export default function BrandTable() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", brandId: "", activeStatus: "" });

  // Fetch brands from backend
  useEffect(() => {
    fetch("https://sarashopy.com/api/admin/brands/list")
      .then(async (res) => {
        const text = await res.text();
        console.log("RAW API RESPONSE:", text);

        try {
          const json = JSON.parse(text);

          if (!Array.isArray(json)) {
            setError("⚠️ Invalid API format: expected an array");
            setLoading(false);
            return;
          }

          setBrands(json);
          setLoading(false);
        } catch (err) {
          console.error("JSON Parse Error:", err);
          setError("⚠️ Failed to parse server response");
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Fetch Error:", err);
        setError("⚠️ Unable to reach server");
        setLoading(false);
      });
  }, []);

  // DELETE brand
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this brand?")) return;

    try {
      const res = await fetch(`https://sarashopy.com/api/admin/brands/delete/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setBrands(brands.filter((c) => c._id !== id));
        alert("✅ Brand deleted successfully!");
      } else {
        alert("❌ Failed to delete brand");
      }
    } catch (err) {
      console.error("Error deleting:", err);
      alert("⚠️ Server error while deleting");
    }
  };


  // Cancel edit
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({ name: "", imageUrl: null });
  };

  // UPDATE Brand
  const handleUpdate = async (id) => {
    const formData = new FormData();
    formData.append("name", editForm.name);

    if (editForm.imageUrl) {
      formData.append("image", editForm.imageUrl);
    }

    try {
      const res = await fetch(`https://sarashopy.com/api/admin/brands/update/${id}`, {
        method: "PUT",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setBrands((prev) =>
          prev.map((cat) =>
            cat._id === id
              ? {
                  ...cat,
                  name: editForm.name,
                  brandId: editForm.brandId,
                  status: editForm.activeStatus,
                }
              : cat
          )
        );

        alert("✅ Brand updated successfully!");
        setEditingId(null);
      } else {
        alert("❌ " + data.message);
      }
    } catch (err) {
      console.error("Error updating brand:", err);
      alert("⚠️ Something went wrong!");
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="text-center text-gray-300 py-10">
        ⏳ Loading brands...
      </div>
    );
  }

  // Error screen
  if (error) {
    return (
      <div className="text-center text-red-400 py-10 font-semibold">
        {error}
      </div>
    );
  }

  return (
    <div className="bg-gray-900 rounded-lg shadow-lg border border-gray-800 p-6">
      <h2 className="text-xl font-semibold text-white mb-6">Brand Table</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="py-3 px-4 text-left text-gray-400 font-medium">Name</th>
              <th className="py-3 px-4 text-left text-gray-400 font-medium">Brand Id</th>
              <th className="py-3 px-4 text-left text-gray-400 font-medium">Active or Inactive</th>
              <th className="py-3 px-4 text-left text-gray-400 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {brands.map((cat) => (
              <tr key={cat._id} className="border-b border-gray-800 hover:bg-gray-800">
                <td className="py-3 px-4 text-white">
                  {editingId === cat._id ? (
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) =>
                        setEditForm({ ...editForm, name: e.target.value })
                      }
                      className="bg-gray-800 border border-gray-700 text-white px-2 py-1 rounded w-48 focus:outline-none focus:border-yellow-500"
                    />
                  ) : (
                    cat.name
                  )}
                </td>
                <td className="py-3 px-4 text-white">
                  {editingId === cat._id ? (
                    <input
                      type="text"
                      value={editForm.brandId}
                      onChange={(e) =>
                        setEditForm({ ...editForm, brandId: e.target.value })
                      }
                      className="bg-gray-800 border border-gray-700 text-white px-2 py-1 rounded w-48 focus:outline-none focus:border-yellow-500"
                    />
                  ) : (
                    cat.brandId
                  )}
                </td>
                <td className="py-3 px-4 text-white">
                    {editingId === cat._id ? (
                        <select
                            value={editForm.activeStatus}
                            onChange={(e) =>
                                setEditForm({ ...editForm, activeStatus: e.target.value })
                            }
                            className="bg-gray-800 border border-gray-700 text-white px-2 py-1 rounded w-48 focus:outline-none focus:border-yellow-500"
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    ) : (
                        cat.status
                    )}
                </td>
                <td className="py-3 px-4">
                  <div className="flex gap-2">
                    {editingId === cat._id ? (
                      <>
                        <button
                          onClick={() => handleUpdate(cat._id)}
                          className="p-1 text-green-500 hover:text-green-400 transition-colors"
                          title="Save"
                        >
                          <FiCheck />
                        </button>

                        <button
                          onClick={handleCancelEdit}
                          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                          title="Cancel"
                        >
                          <FiX />
                        </button>
                      </>
                    ) : (
                      <>
                        {/* <button
                          onClick={() => handleEdit(cat)}
                          className="p-1 text-gray-400 hover:text-yellow-500 transition-colors"
                          title="Edit"
                        >
                          <FiEdit2 />
                        </button> */}

                        <button
                          onClick={() => handleDelete(cat._id)}
                          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                          title="Delete"
                        >
                          <FiTrash2 />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
