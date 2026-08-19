import React, { useState } from "react";
import {
  MapPin,
  Plus,
  Edit2,
  Trash2,
  Search,
  X,
  Image as ImageIcon,
  CheckCircle2,
  Upload,
  Check
} from "lucide-react";
import { useData } from "../../context/DataContext";

const presetImages = [
  { label: "Pangong Tso Lake", url: "/images/ladakh_pangong_hero.png" },
  { label: "Nubra Sand Dunes", url: "/images/ladakh_nubra_camels.png" },
  { label: "Khardung La Pass", url: "/images/ladakh_bike_expedition.png" },
  { label: "Tulip Garden Srinagar", url: "/images/kashmir_spring_tulip_garden.png" },
  { label: "Gulmarg Snow Slopes", url: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=800&q=85" },
  { label: "Pahalgam Lidder River", url: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=85" }
];

export default function AdminDestinations() {
  const { destinations, addDestination, updateDestination, deleteDestination } = useData();
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("all");
  const [editingDest, setEditingDest] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    region: "Kashmir",
    altitude: "1,585m",
    bestTime: "April – October",
    tag: "Must Visit",
    image: "/images/kashmir_spring_tulip_garden.png",
    desc: "",
    highlightsText: "Scenic spot, Photography point, Cable car"
  });

  const filteredDestinations = destinations.filter((d) => {
    const matchesSearch =
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.desc.toLowerCase().includes(search.toLowerCase());
    const matchesRegion =
      regionFilter === "all" || d.region.toLowerCase() === regionFilter.toLowerCase();
    return matchesSearch && matchesRegion;
  });

  function handleOpenCreate() {
    setEditingDest(null);
    setFormData({
      title: "",
      region: "Kashmir",
      altitude: "1,585m",
      bestTime: "April – October",
      tag: "Must Visit",
      image: "/images/kashmir_spring_tulip_garden.png",
      desc: "Describe the beauty, weather, and key attractions of this destination.",
      highlightsText: "Boating, Photography, Sunset views"
    });
    setIsModalOpen(true);
  }

  function handleOpenEdit(dest) {
    setEditingDest(dest);
    setFormData({
      title: dest.title,
      region: dest.region || "Kashmir",
      altitude: dest.altitude || "2,000m",
      bestTime: dest.bestTime || "May – September",
      tag: dest.tag || "Spotlight",
      image: dest.image || "/images/kashmir_spring_tulip_garden.png",
      desc: dest.desc || "",
      highlightsText: dest.highlights ? dest.highlights.join(", ") : "Sightseeing"
    });
    setIsModalOpen(true);
  }

  function handleDelete(dest) {
    if (window.confirm(`Are you sure you want to delete "${dest.title}"?`)) {
      deleteDestination(dest.id);
    }
  }

  function handleImageFileUpload(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  }

  function handleSave(e) {
    e.preventDefault();
    const highlightsArray = formData.highlightsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: formData.title,
      region: formData.region,
      altitude: formData.altitude,
      bestTime: formData.bestTime,
      tag: formData.tag,
      image: formData.image,
      desc: formData.desc,
      highlights: highlightsArray
    };

    if (editingDest) {
      updateDestination(editingDest.id, payload);
    } else {
      addDestination(payload);
    }

    setIsModalOpen(false);
  }

  return (
    <div className="admin-destinations-page">
      <div className="admin-page-header">
        <div>
          <h1>Manage Destinations</h1>
          <p>Add new Himalayan locations, edit altitudes, best travel months, and upload cover photos.</p>
        </div>
        <button onClick={handleOpenCreate} className="btn btn-yellow">
          <Plus size={16} /> Add Destination
        </button>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar admin-filter-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search Pangong, Gulmarg, Nubra, altitude..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <button
            className={`filter-btn ${regionFilter === "all" ? "active" : ""}`}
            onClick={() => setRegionFilter("all")}
          >
            All ({destinations.length})
          </button>
          <button
            className={`filter-btn ${regionFilter === "ladakh" ? "active" : ""}`}
            onClick={() => setRegionFilter("ladakh")}
          >
            🏔️ Ladakh ({destinations.filter((d) => d.region === "Ladakh").length})
          </button>
          <button
            className={`filter-btn ${regionFilter === "kashmir" ? "active" : ""}`}
            onClick={() => setRegionFilter("kashmir")}
          >
            🌸 Kashmir ({destinations.filter((d) => d.region === "Kashmir").length})
          </button>
        </div>
      </div>

      {/* Destinations List */}
      <div className="admin-card">
        <div className="admin-table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Destination</th>
                <th>Region</th>
                <th>Altitude</th>
                <th>Best Season</th>
                <th>Badge Tag</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDestinations.map((d) => (
                <tr key={d.id}>
                  <td>
                    <img
                      src={d.image}
                      alt={d.title}
                      className="admin-table-thumb"
                    />
                  </td>
                  <td>
                    <strong>{d.title}</strong>
                    <small style={{ display: "block", color: "var(--gray)", maxWidth: 300 }}>
                      {d.desc ? d.desc.slice(0, 70) + "..." : ""}
                    </small>
                  </td>
                  <td>
                    <span className={`status-pill ${d.region?.toLowerCase() || "kashmir"}`}>
                      {d.region || "Kashmir"}
                    </span>
                  </td>
                  <td><code>{d.altitude}</code></td>
                  <td>{d.bestTime}</td>
                  <td><span className="badge-outline">{d.tag}</span></td>
                  <td>
                    <div className="action-buttons-group">
                      <button
                        onClick={() => handleOpenEdit(d)}
                        className="action-btn edit-btn"
                        title="Edit Destination"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(d)}
                        className="action-btn delete-btn"
                        title="Delete Destination"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div
            className="modal-card admin-form-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close-btn"
              onClick={() => setIsModalOpen(false)}
            >
              <X size={20} />
            </button>

            <h2>{editingDest ? `Edit "${editingDest.title}"` : "Add New Destination"}</h2>
            <p className="subtext">Configure destination metadata and photos for website showcase.</p>

            <form onSubmit={handleSave} className="admin-editor-form">
              <div className="form-row">
                <label>
                  Destination Name *
                  <input
                    type="text"
                    required
                    placeholder="e.g. Zanskar Valley"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </label>
                <label>
                  Region *
                  <select
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  >
                    <option value="Kashmir">Kashmir</option>
                    <option value="Ladakh">Ladakh</option>
                  </select>
                </label>
              </div>

              <div className="form-row">
                <label>
                  Altitude (meters / feet)
                  <input
                    type="text"
                    placeholder="e.g. 4,350m (14,270 ft)"
                    value={formData.altitude}
                    onChange={(e) => setFormData({ ...formData, altitude: e.target.value })}
                  />
                </label>
                <label>
                  Best Months to Visit
                  <input
                    type="text"
                    placeholder="e.g. May to September"
                    value={formData.bestTime}
                    onChange={(e) => setFormData({ ...formData, bestTime: e.target.value })}
                  />
                </label>
                <label>
                  Badge Tag
                  <input
                    type="text"
                    placeholder="e.g. Turquoise Lake"
                    value={formData.tag}
                    onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                  />
                </label>
              </div>

              {/* Image Manager Box */}
              <div className="form-section-box">
                <h4><ImageIcon size={16} /> Destination Cover Image</h4>
                <div className="image-manager-grid">
                  <div className="image-preview-preview">
                    <img src={formData.image} alt="Preview" />
                  </div>
                  <div className="image-inputs">
                    <label>
                      Paste Image URL:
                      <input
                        type="text"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        placeholder="https://..."
                      />
                    </label>

                    <div style={{ marginTop: 8 }}>
                      <small style={{ fontWeight: 700, display: "block", marginBottom: 6 }}>
                        Upload Image File from Device:
                      </small>
                      <label className="btn btn-outline-dark file-upload-btn">
                        <Upload size={14} /> Upload Destination Photo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageFileUpload}
                          style={{ display: "none" }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="preset-images-picker">
                  <small>Select Preset Himalayan Image:</small>
                  <div className="presets-flex">
                    {presetImages.map((img) => (
                      <button
                        key={img.label}
                        type="button"
                        className={`preset-chip ${formData.image === img.url ? "active" : ""}`}
                        onClick={() => setFormData({ ...formData, image: img.url })}
                      >
                        {formData.image === img.url && <Check size={12} />} {img.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <label>
                Destination Description *
                <textarea
                  rows="3"
                  required
                  placeholder="Provide an engaging description of this Himalayan destination..."
                  value={formData.desc}
                  onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                />
              </label>

              <label>
                Key Highlights (comma separated)
                <input
                  type="text"
                  placeholder="Gondola Ride, Skiing, Igloo Cafe, Pine Forest"
                  value={formData.highlightsText}
                  onChange={(e) => setFormData({ ...formData, highlightsText: e.target.value })}
                />
              </label>

              <div className="modal-form-actions" style={{ marginTop: 24 }}>
                <button type="button" className="btn btn-outline-dark" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-yellow">
                  <CheckCircle2 size={16} /> Save Destination
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
