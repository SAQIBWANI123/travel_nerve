import React, { useState } from "react";
import {
  Package,
  Plus,
  Edit2,
  Trash2,
  Search,
  X,
  Image as ImageIcon,
  CheckCircle2,
  Clock,
  Sparkles,
  Upload,
  Eye,
  Check
} from "lucide-react";
import { useData } from "../../context/DataContext";

const presetImages = [
  { label: "Pangong Lake Hero", url: "/images/ladakh_pangong_hero.png" },
  { label: "Ladakh Bike Expedition", url: "/images/ladakh_bike_expedition.png" },
  { label: "Nubra Valley Camels", url: "/images/ladakh_nubra_camels.png" },
  { label: "Kashmir Spring Tulip Garden", url: "/images/kashmir_spring_tulip_garden.png" },
  { label: "Gulmarg Winter Snow", url: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=800&q=85" },
  { label: "Pahalgam Valley", url: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=85" }
];

export default function AdminPackages() {
  const { packages, addPackage, updatePackage, deletePackage } = useData();
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("all");
  const [editingPkg, setEditingPkg] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    region: "Kashmir",
    category: "kashmir",
    duration: "5 Nights / 6 Days",
    price: "₹24,999",
    originalPrice: "₹30,999",
    tag: "Popular Choice",
    image: "/images/kashmir_spring_tulip_garden.png",
    detailsText: "Srinagar, Gulmarg, Pahalgam",
    inclusionsText: "Hotels with Breakfast & Dinner, Private Cab, Shikara Ride",
    itinerary: [
      { day: "Day 1", title: "Arrival in Srinagar & Shikara Ride", desc: "Pickup from airport, houseboat check-in and sunset Shikara ride." },
      { day: "Day 2", title: "Srinagar to Gulmarg Day Trip", desc: "Visit Gulmarg Gondola phase 1 & 2 and snow points." }
    ]
  });

  const filteredPackages = packages.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.duration.toLowerCase().includes(search.toLowerCase()) ||
      p.tag.toLowerCase().includes(search.toLowerCase());
    const matchesRegion =
      regionFilter === "all" || p.region.toLowerCase() === regionFilter.toLowerCase();
    return matchesSearch && matchesRegion;
  });

  function handleOpenCreate() {
    setEditingPkg(null);
    setFormData({
      title: "",
      region: "Kashmir",
      category: "kashmir",
      duration: "5 Nights / 6 Days",
      price: "₹24,999",
      originalPrice: "₹30,999",
      tag: "Popular Choice",
      image: "/images/kashmir_spring_tulip_garden.png",
      detailsText: "Srinagar, Gulmarg, Pahalgam",
      inclusionsText: "Hotels with Breakfast & Dinner, Private Cab, Shikara Ride",
      itinerary: [
        { day: "Day 1", title: "Arrival & Transfer", desc: "Welcome pickup and hotel check-in." },
        { day: "Day 2", title: "Sightseeing & Exploration", desc: "Guided tour of key highlights." }
      ]
    });
    setIsModalOpen(true);
  }

  function handleOpenEdit(pkg) {
    setEditingPkg(pkg);
    setFormData({
      title: pkg.title,
      region: pkg.region || "Kashmir",
      category: pkg.category || "kashmir",
      duration: pkg.duration || "5 Nights / 6 Days",
      price: pkg.price || "₹24,999",
      originalPrice: pkg.originalPrice || "",
      tag: pkg.tag || "Special Package",
      image: pkg.image || "/images/kashmir_spring_tulip_garden.png",
      detailsText: pkg.details ? pkg.details.join(", ") : "Srinagar, Gulmarg",
      inclusionsText: pkg.inclusions ? pkg.inclusions.join(", ") : "Hotels, Breakfast, Cab",
      itinerary: pkg.itinerary || [
        { day: "Day 1", title: "Arrival", desc: "Pickup and hotel transfer." }
      ]
    });
    setIsModalOpen(true);
  }

  function handleDelete(pkg) {
    if (window.confirm(`Are you sure you want to delete "${pkg.title}"?`)) {
      deletePackage(pkg.id);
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
    const detailsArray = formData.detailsText.split(",").map((s) => s.trim()).filter(Boolean);
    const inclusionsArray = formData.inclusionsText.split(",").map((s) => s.trim()).filter(Boolean);

    const payload = {
      title: formData.title,
      region: formData.region,
      category: formData.category,
      duration: formData.duration,
      price: formData.price,
      originalPrice: formData.originalPrice,
      tag: formData.tag,
      image: formData.image,
      details: detailsArray,
      inclusions: inclusionsArray,
      itinerary: formData.itinerary,
      rating: editingPkg?.rating || 4.9,
      reviews: editingPkg?.reviews || 120
    };

    if (editingPkg) {
      updatePackage(editingPkg.id, payload);
    } else {
      addPackage(payload);
    }

    setIsModalOpen(false);
  }

  function handleAddItineraryDay() {
    const nextDayNum = formData.itinerary.length + 1;
    setFormData((prev) => ({
      ...prev,
      itinerary: [
        ...prev.itinerary,
        { day: `Day ${nextDayNum}`, title: "New Itinerary Step", desc: "Add description for this day's activities." }
      ]
    }));
  }

  function handleRemoveItineraryDay(index) {
    setFormData((prev) => ({
      ...prev,
      itinerary: prev.itinerary.filter((_, i) => i !== index)
    }));
  }

  function handleItineraryChange(index, field, value) {
    setFormData((prev) => {
      const updated = [...prev.itinerary];
      updated[index][field] = value;
      return { ...prev, itinerary: updated };
    });
  }

  return (
    <div className="admin-packages-page">
      <div className="admin-page-header">
        <div>
          <h1>Manage Tour Packages</h1>
          <p>Create new tour itineraries, update package prices, edit details, and change cover images.</p>
        </div>
        <button onClick={handleOpenCreate} className="btn btn-yellow">
          <Plus size={16} /> Create New Package
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="filter-bar admin-filter-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search package title, duration, tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <button
            className={`filter-btn ${regionFilter === "all" ? "active" : ""}`}
            onClick={() => setRegionFilter("all")}
          >
            All ({packages.length})
          </button>
          <button
            className={`filter-btn ${regionFilter === "ladakh" ? "active" : ""}`}
            onClick={() => setRegionFilter("ladakh")}
          >
            🏔️ Ladakh ({packages.filter((p) => p.region === "Ladakh").length})
          </button>
          <button
            className={`filter-btn ${regionFilter === "kashmir" ? "active" : ""}`}
            onClick={() => setRegionFilter("kashmir")}
          >
            🌸 Kashmir ({packages.filter((p) => p.region === "Kashmir").length})
          </button>
        </div>
      </div>

      {/* Packages Table List */}
      <div className="admin-card">
        <div className="admin-table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Package Title</th>
                <th>Region</th>
                <th>Duration</th>
                <th>Price</th>
                <th>Tag</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPackages.map((p) => (
                <tr key={p.id}>
                  <td>
                    <img
                      src={p.image}
                      alt={p.title}
                      className="admin-table-thumb"
                    />
                  </td>
                  <td>
                    <strong>{p.title}</strong>
                    <small style={{ display: "block", color: "var(--gray)" }}>
                      {p.details ? p.details.join(" • ") : ""}
                    </small>
                  </td>
                  <td>
                    <span className={`status-pill ${p.region?.toLowerCase() || "kashmir"}`}>
                      {p.region || "Kashmir"}
                    </span>
                  </td>
                  <td>{p.duration}</td>
                  <td>
                    <strong style={{ color: "var(--black)", fontSize: 15 }}>{p.price}</strong>
                    {p.originalPrice && <span className="strike" style={{ marginLeft: 6, fontSize: 12 }}>{p.originalPrice}</span>}
                  </td>
                  <td><span className="badge-outline">{p.tag}</span></td>
                  <td>
                    <div className="action-buttons-group">
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="action-btn edit-btn"
                        title="Edit Package"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(p)}
                        className="action-btn delete-btn"
                        title="Delete Package"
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

            <h2>{editingPkg ? `Edit "${editingPkg.title}"` : "Create New Tour Package"}</h2>
            <p className="subtext">Fill in the fields below. Changes will immediately sync to the live website.</p>

            <form onSubmit={handleSave} className="admin-editor-form">
              <div className="form-row">
                <label>
                  Package Title *
                  <input
                    type="text"
                    required
                    placeholder="e.g. Royal Kashmir 6 Days Tour"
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
                    <option value="Combined">Combined (Kashmir + Ladakh)</option>
                  </select>
                </label>
              </div>

              <div className="form-row">
                <label>
                  Category *
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="kashmir">Kashmir Classic</option>
                    <option value="ladakh">Ladakh Special</option>
                    <option value="biker">Motorbike Expedition</option>
                    <option value="honeymoon">Honeymoon Special</option>
                  </select>
                </label>
                <label>
                  Duration *
                  <input
                    type="text"
                    required
                    placeholder="e.g. 5 Nights / 6 Days"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Selling Price per person *
                  <input
                    type="text"
                    required
                    placeholder="e.g. ₹24,999"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                </label>
                <label>
                  Original Price (Strikethrough)
                  <input
                    type="text"
                    placeholder="e.g. ₹32,999"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                  />
                </label>
                <label>
                  Badge Tag
                  <input
                    type="text"
                    placeholder="e.g. Bestseller / Luxury"
                    value={formData.tag}
                    onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                  />
                </label>
              </div>

              {/* Image Manager Section */}
              <div className="form-section-box">
                <h4><ImageIcon size={16} /> Cover Image & Media Asset</h4>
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
                        Or Upload Image File from Computer:
                      </small>
                      <label className="btn btn-outline-dark file-upload-btn">
                        <Upload size={14} /> Upload Custom Photo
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
                  <small>Or Select From High-Resolution Presets:</small>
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
                Stops / Key Details (comma separated)
                <input
                  type="text"
                  placeholder="Srinagar, Gulmarg, Pahalgam, Sonmarg"
                  value={formData.detailsText}
                  onChange={(e) => setFormData({ ...formData, detailsText: e.target.value })}
                />
              </label>

              <label>
                Inclusions (comma separated)
                <input
                  type="text"
                  placeholder="3-Star Hotels, All Breakfasts & Dinners, Private Vehicle, Shikara Ride"
                  value={formData.inclusionsText}
                  onChange={(e) => setFormData({ ...formData, inclusionsText: e.target.value })}
                />
              </label>

              {/* Itinerary Builder */}
              <div className="form-section-box">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <h4 style={{ margin: 0 }}>Day-Wise Detailed Itinerary ({formData.itinerary.length} Days)</h4>
                  <button
                    type="button"
                    onClick={handleAddItineraryDay}
                    className="btn btn-black"
                    style={{ fontSize: 12, padding: "5px 12px" }}
                  >
                    + Add Day
                  </button>
                </div>

                <div className="itinerary-editor-list">
                  {formData.itinerary.map((step, idx) => (
                    <div key={idx} className="itinerary-editor-row">
                      <div className="day-badge-input">
                        <input
                          type="text"
                          value={step.day}
                          onChange={(e) => handleItineraryChange(idx, "day", e.target.value)}
                        />
                      </div>
                      <div className="step-inputs">
                        <input
                          type="text"
                          placeholder="Title (e.g. Arrival in Leh)"
                          value={step.title}
                          onChange={(e) => handleItineraryChange(idx, "title", e.target.value)}
                        />
                        <textarea
                          rows="2"
                          placeholder="Day description..."
                          value={step.desc}
                          onChange={(e) => handleItineraryChange(idx, "desc", e.target.value)}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveItineraryDay(idx)}
                        className="action-btn delete-btn"
                        title="Remove Day"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-form-actions" style={{ marginTop: 24 }}>
                <button type="button" className="btn btn-outline-dark" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-yellow">
                  <CheckCircle2 size={16} /> Save & Sync Package
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
