import { useState, useEffect } from "react";
import { FiEdit2, FiTrash2, FiCheck, FiX, FiPlus } from "react-icons/fi";
import AddSuperAgentModal from "./AddSuperAgentModal";

export default function SuperAgentTable() {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const [superAgents, setSuperAgents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [districts, setDistricts] = useState([]);
  
  // State for form when editing a super agent
  // NOTE: We still keep 'password' here for the edit form functionality
  const [editForm, setEditForm] = useState({
    username: "",
    password: "",
    email: "",
    phone: "",
    place: "",
    state: "Kerala",
    isVerified: false,
  });

  // Fetch super agents from backend on component mount
  const fetchSuperAgents = () => {
    fetch(`${API_BASE_URL}/api/admin/superagent`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log('Super Agents data:', data);
        setSuperAgents(data);
      })
      .catch((err) => {
        console.error("Error fetching super agents:", err);
        setSuperAgents([]);
      });
  };

  // Fetch districts on component mount
  useEffect(() => {
    fetch(`${API_BASE_URL}/api/admin/districts/list`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch districts');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setDistricts(data);
        }
      })
      .catch((err) => {
        console.error("Error fetching districts:", err);
      });
  }, []);

  useEffect(() => {
    fetchSuperAgents();
  }, []);

  const toggleVerification = async (id) => {
    try {
      const superAgent = superAgents.find(a => a._id === id);
      const updatedStatus = !superAgent.isVerified;
      
      const res = await fetch(`${API_BASE_URL}/api/admin/superagent/verify/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ isVerified: updatedStatus }),
      });
      
      if (res.ok) {
        const data = await res.json();
        setSuperAgents(superAgents.map(a => 
          a._id === id ? data.superagent : a
        ));
        alert(`✅ Super Agent ${updatedStatus ? 'verified' : 'unverified'} successfully!`);
      } else {
        const errorData = await res.json();
        alert(`❌ Failed to update verification status: ${errorData.message}`);
      }
    } catch (err) {
      console.error("Error updating verification status:", err);
      alert("⚠️ Something went wrong!");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this super agent?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/superagent/superagent-delete/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setSuperAgents(superAgents.filter((a) => a._id !== id));
        alert("✅ Super Agent deleted successfully!");
      } else {
        alert("❌ Failed to delete super agent");
      }
    } catch (err) {
      console.error("Error deleting:", err);
    }
  };

  const handleEdit = (superAgent) => {
    setEditingId(superAgent._id);
    setEditForm({
      username: superAgent.username,
      password: "", // IMPORTANT: Start with an empty password for editing
      email: superAgent.email || "",
      phone: superAgent.phone || "",
      place: superAgent.place || "",
      state: superAgent.state || "Kerala",
      isVerified: superAgent.isVerified || false,
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditForm({
      ...editForm,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleUpdate = async (id) => {
    try {
      const payload = { ...editForm };
      if (!payload.password) {
        delete payload.password; // Remove password key if it's empty
      }

      const res = await fetch(`${API_BASE_URL}/api/admin/superagent/superagent-update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      
      if (res.ok) {
        const updatedSuperAgent = await res.json();
        setSuperAgents((prev) =>
          prev.map((superAgent) =>
            superAgent._id === id ? updatedSuperAgent : superAgent
          )
        );
        alert("✅ Super Agent updated successfully!");
        setEditingId(null);
      } else {
        const errorData = await res.json();
        alert(`❌ Failed to update super agent: ${errorData.message}`);
      }
    } catch (err) {
      console.error("Error updating super agent:", err);
      alert("⚠️ Something went wrong!");
    }
  };

  return (
    <div className="bg-gray-900 rounded-lg shadow-lg border border-gray-800 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-4">
        <h2 className="text-xl font-semibold text-white">Super Agent Table</h2>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="text-sm text-gray-400">
            Total Super Agents: {superAgents.length}
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-black font-medium rounded-lg hover:bg-yellow-400 transition-colors"
          >
            <FiPlus />
            <span className="hidden sm:inline">Add Super Agent</span>
          </button>
        </div>
      </div>
      
      {superAgents.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No super agents found. Please add a super agent to get started.
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="py-3 px-4 text-left text-gray-400 font-medium">Username</th>
                  <th className="py-3 px-4 text-left text-gray-400 font-medium">Email</th>
                  <th className="py-3 px-4 text-left text-gray-400 font-medium">Phone</th>
                  <th className="py-3 px-4 text-left text-gray-400 font-medium">Location</th>
                  <th className="py-3 px-4 text-left text-gray-400 font-medium">Verified</th>
                  <th className="py-3 px-4 text-left text-gray-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {superAgents.map((superAgent) => (
                  <tr key={superAgent._id} className="border-b border-gray-800 hover:bg-gray-800">
                    {/* Username column */}
                    <td className="py-3 px-4 text-white">
                      {editingId === superAgent._id ? (
                        <input
                          type="text"
                          name="username"
                          value={editForm.username}
                          onChange={handleInputChange}
                          className="bg-gray-800 border border-gray-700 text-white px-2 py-1 rounded w-32 focus:outline-none focus:border-yellow-500"
                        />
                      ) : (
                        superAgent.username
                      )}
                    </td>
                    
                    {/* Email column */}
                    <td className="py-3 px-4 text-gray-300">
                      {editingId === superAgent._id ? (
                        <input
                          type="email"
                          name="email"
                          value={editForm.email}
                          onChange={handleInputChange}
                          className="bg-gray-800 border border-gray-700 text-white px-2 py-1 rounded w-40 focus:outline-none focus:border-yellow-500"
                        />
                      ) : (
                        superAgent.email || 'N/A'
                      )}
                    </td>
                    
                    {/* Phone column */}
                    <td className="py-3 px-4 text-gray-300">
                      {editingId === superAgent._id ? (
                        <input
                          type="text"
                          name="phone"
                          value={editForm.phone}
                          onChange={handleInputChange}
                          className="bg-gray-800 border border-gray-700 text-white px-2 py-1 rounded w-32 focus:outline-none focus:border-yellow-500"
                        />
                      ) : (
                        superAgent.phone || 'N/A'
                      )}
                    </td>
                    
                    {/* Location column */}
                    <td className="py-3 px-4 text-gray-300">
                      {editingId === superAgent._id ? (
                        <div className="space-y-1">
                          <select
                            name="place"
                            value={editForm.place}
                            onChange={handleInputChange}
                            className="bg-gray-800 border border-gray-700 text-white px-2 py-1 rounded w-40 focus:outline-none focus:border-yellow-500"
                          >
                            <option value="">Select District</option>
                            {districts.map((district, index) => (
                              <option key={index} value={district.District}>
                                {district.District}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            name="state"
                            value={editForm.state}
                            onChange={handleInputChange}
                            placeholder="State"
                            className="bg-gray-800 border border-gray-700 text-white px-2 py-1 rounded w-40 focus:outline-none focus:border-yellow-500"
                          />
                        </div>
                      ) : (
                        <div>
                          <div>{superAgent.place || 'N/A'}</div>
                          <div className="text-xs text-gray-500">{superAgent.state || 'N/A'}</div>
                        </div>
                      )}
                    </td>
                    
                    {/* Verification Status column */}
                    <td className="py-3 px-4">
                      {editingId === superAgent._id ? (
                        <button
                          onClick={() => setEditForm({...editForm, isVerified: !editForm.isVerified})}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            editForm.isVerified ? "bg-green-600" : "bg-gray-600"
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              editForm.isVerified
                                ? "translate-x-6"
                                : "translate-x-1"
                            }`}
                          />
                        </button>
                      ) : (
                        <button
                          onClick={() => toggleVerification(superAgent._id)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            superAgent.isVerified ? "bg-green-600" : "bg-gray-600"
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              superAgent.isVerified
                                ? "translate-x-6"
                                : "translate-x-1"
                            }`}
                          />
                        </button>
                      )}
                    </td>
                    
                    {/* Actions column */}
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        {editingId === superAgent._id ? (
                          <>
                            <button
                              onClick={() => handleUpdate(superAgent._id)}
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
                            <button
                              onClick={() => handleEdit(superAgent)}
                              className="p-1 text-gray-400 hover:text-yellow-500 transition-colors"
                              title="Edit"
                            >
                              <FiEdit2 />
                            </button>
                            <button
                              onClick={() => handleDelete(superAgent._id)}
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

          {/* Mobile & Tablet Card View */}
          <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
            {superAgents.map((superAgent) => (
              <div key={superAgent._id} className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                {/* Super Agent Header with Actions */}
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-white font-medium text-lg">
                      {editingId === superAgent._id ? (
                        <input
                          type="text"
                          name="username"
                          value={editForm.username}
                          onChange={handleInputChange}
                          className="bg-gray-700 border border-gray-600 text-white px-2 py-1 rounded w-full focus:outline-none focus:border-yellow-500"
                        />
                      ) : (
                        superAgent.username
                      )}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {editingId === superAgent._id ? (
                        <input
                          type="email"
                          name="email"
                          value={editForm.email}
                          onChange={handleInputChange}
                          className="bg-gray-700 border border-gray-600 text-white px-2 py-1 rounded w-full focus:outline-none focus:border-yellow-500"
                        />
                      ) : (
                        superAgent.email || 'N/A'
                      )}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {editingId === superAgent._id ? (
                      <>
                        <button
                          onClick={() => handleUpdate(superAgent._id)}
                          className="p-2 text-green-500 hover:text-green-400 transition-colors"
                          title="Save"
                        >
                          <FiCheck size={18} />
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          title="Cancel"
                        >
                          <FiX size={18} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEdit(superAgent)}
                          className="p-2 text-gray-400 hover:text-yellow-500 transition-colors"
                          title="Edit"
                        >
                          <FiEdit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(superAgent._id)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                          title="Delete"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Phone Section */}
                <div className="mb-3">
                  <h4 className="text-gray-400 font-medium mb-2">Phone</h4>
                  {editingId === superAgent._id ? (
                    <input
                      type="text"
                      name="phone"
                      value={editForm.phone}
                      onChange={handleInputChange}
                      className="bg-gray-700 border border-gray-600 text-white px-2 py-1 rounded w-full focus:outline-none focus:border-yellow-500"
                    />
                  ) : (
                    <p className="text-gray-300">{superAgent.phone || 'N/A'}</p>
                  )}
                </div>

                {/* Location Section */}
                <div className="mb-3">
                  <h4 className="text-gray-400 font-medium mb-2">Location</h4>
                  {editingId === superAgent._id ? (
                    <div className="space-y-2">
                      <div>
                        <label className="text-xs text-gray-500">District</label>
                        <select
                          name="place"
                          value={editForm.place}
                          onChange={handleInputChange}
                          className="bg-gray-700 border border-gray-600 text-white px-2 py-1 rounded w-full focus:outline-none focus:border-yellow-500"
                        >
                          <option value="">Select District</option>
                          {districts.map((district, index) => (
                            <option key={index} value={district.District}>
                              {district.District}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-gray-500">State</label>
                        <input
                          type="text"
                          name="state"
                          value={editForm.state}
                          onChange={handleInputChange}
                          placeholder="State"
                          className="bg-gray-700 border border-gray-600 text-white px-2 py-1 rounded w-full focus:outline-none focus:border-yellow-500"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="text-gray-300">
                      <div>{superAgent.place || 'N/A'}</div>
                      <div className="text-xs text-gray-500">{superAgent.state || 'N/A'}</div>
                    </div>
                  )}
                </div>

                {/* Verification Status Section */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-gray-400 mr-2">Verified:</span>
                    {editingId === superAgent._id ? (
                      <button
                        onClick={() => setEditForm({...editForm, isVerified: !editForm.isVerified})}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          editForm.isVerified ? "bg-green-600" : "bg-gray-600"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            editForm.isVerified
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    ) : (
                      <button
                        onClick={() => toggleVerification(superAgent._id)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          superAgent.isVerified ? "bg-green-600" : "bg-gray-600"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            superAgent.isVerified
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    )}
                  </div>
                  <span className="text-xs text-gray-500">
                    {editingId === superAgent._id 
                      ? (editForm.isVerified ? "Verified" : "Not Verified")
                      : (superAgent.isVerified ? "Verified" : "Not Verified")
                    }
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      
      {/* Add Super Agent Modal */}
      {showAddModal && (
        <AddSuperAgentModal
          closeModal={() => setShowAddModal(false)}
          onSuperAgentAdded={fetchSuperAgents}
        />
      )}
    </div>
  );
}