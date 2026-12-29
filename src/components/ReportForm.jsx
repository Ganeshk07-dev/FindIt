import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Send, ImagePlus, X } from "lucide-react";
import Field from "./Field";
import useItems from "../hooks/useItems";
import useAuth from "../hooks/useAuth";
import { CATEGORIES } from "../data/constants";
import "../styles/forms.css";

// Text that changes between the Lost and Found versions of the form
const CONFIG = {
  lost: {
    titlePlaceholder: "e.g. Black iPhone 14",
    descPlaceholder: "Colour, brand, marks, anything that identifies it",
    locationLabel: "Where did you lose it?",
    dateLabel: "Date lost",
    submitLabel: "Submit lost report",
  },
  found: {
    titlePlaceholder: "e.g. Brown leather wallet",
    descPlaceholder: "Describe it, but keep one detail private to verify the owner",
    locationLabel: "Where did you find it?",
    dateLabel: "Date found",
    submitLabel: "Submit found report",
  },
};

const EMPTY_FORM = {
  title: "",
  category: "",
  description: "",
  location: "",
  date: "",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
};

// Today's date as YYYY-MM-DD in the user's local time zone
const today = new Date().toLocaleDateString("en-CA");

// Images are stored in localStorage as text, so keep them small
const MAX_IMAGE_SIZE = 500 * 1024; // 500 KB

function validate(data) {
  const errors = {};

  if (data.title.trim().length < 3) errors.title = "Title must be at least 3 characters.";
  if (!data.category) errors.category = "Please select a category.";
  if (data.description.trim().length < 10)
    errors.description = "Description must be at least 10 characters.";
  if (!data.location.trim()) errors.location = "Please enter a location.";

  if (!data.date) errors.date = "Please choose a date.";
  else if (data.date > today) errors.date = "Date cannot be in the future.";

  if (!data.contactName.trim()) errors.contactName = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(data.contactEmail.trim()))
    errors.contactEmail = "Please enter a valid email address.";
  if (data.contactPhone.trim() && !/^\d{10}$/.test(data.contactPhone.trim()))
    errors.contactPhone = "Phone number must be 10 digits.";

  return errors;
}

function ReportForm({ type }) {
  const text = CONFIG[type];
  const navigate = useNavigate();
  const { addItem } = useItems();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    ...EMPTY_FORM,
    contactName: user.name,
    contactEmail: user.email,
  });
  const [errors, setErrors] = useState({});
  const [image, setImage] = useState("");

  // One handler for every field, using the input's "name" attribute
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, image: "Please choose an image file." }));
      e.target.value = "";
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setErrors((prev) => ({ ...prev, image: "Image must be smaller than 500 KB." }));
      e.target.value = "";
      return;
    }

    // Convert the file into a text string we can save
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
      setErrors((prev) => ({ ...prev, image: "" }));
    };
    reader.readAsDataURL(file);
  };

  const inputClass = (name) => (errors[name] ? "input input--error" : "input");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate(formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    addItem({
      type,
      title: formData.title.trim(),
      category: formData.category,
      description: formData.description.trim(),
      location: formData.location.trim(),
      date: formData.date,
      contactName: formData.contactName.trim(),
      contactEmail: formData.contactEmail.trim(),
      contactPhone: formData.contactPhone.trim(),
      image,
      ownerId: user.id,
    });

    navigate("/browse");
  };

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
           <div className="form-grid">
        <h2 className="form-section-title">Item details</h2>

        <Field label="Item title" htmlFor="title" error={errors.title} full>
          <input
            id="title"
            name="title"
            type="text"
            className={inputClass("title")}
            placeholder={text.titlePlaceholder}
            value={formData.title}
            onChange={handleChange}
          />
        </Field>

        <Field label="Category" htmlFor="category" error={errors.category}>
          <select
            id="category"
            name="category"
            className={inputClass("category")}
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </Field>

        <Field label={text.dateLabel} htmlFor="date" error={errors.date}>
          <input
            id="date"
            name="date"
            type="date"
            max={today}
            className={inputClass("date")}
            value={formData.date}
            onChange={handleChange}
          />
        </Field>

        <Field label={text.locationLabel} htmlFor="location" error={errors.location} full>
          <input
            id="location"
            name="location"
            type="text"
            className={inputClass("location")}
            placeholder="e.g. Central Library, 2nd floor"
            value={formData.location}
            onChange={handleChange}
          />
        </Field>

        <Field label="Description" htmlFor="description" error={errors.description} full>
          <textarea
            id="description"
            name="description"
            className={inputClass("description")}
            placeholder={text.descPlaceholder}
            value={formData.description}
            onChange={handleChange}
          />
        </Field>

        <Field label="Photo (optional, max 500 KB)" htmlFor="image" error={errors.image} full>
          {image ? (
            <div className="image-preview">
              <img src={image} alt="Selected preview" />
              <button
                type="button"
                className="image-preview__remove"
                onClick={() => setImage("")}
                aria-label="Remove photo"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <label htmlFor="image" className="image-upload">
              <ImagePlus size={22} />
              <span>Click to upload a photo</span>
            </label>
          )}
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="visually-hidden"
          />
        </Field>

        <h2 className="form-section-title">Contact details</h2>

        <Field label="Your name" htmlFor="contactName" error={errors.contactName}>
          <input
            id="contactName"
            name="contactName"
            type="text"
            className={inputClass("contactName")}
            value={formData.contactName}
            onChange={handleChange}
          />
        </Field>

        <Field label="Email" htmlFor="contactEmail" error={errors.contactEmail}>
          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            className={inputClass("contactEmail")}
            value={formData.contactEmail}
            onChange={handleChange}
          />
        </Field>

        <Field label="Phone (optional)" htmlFor="contactPhone" error={errors.contactPhone}>
          <input
            id="contactPhone"
            name="contactPhone"
            type="tel"
            className={inputClass("contactPhone")}
            placeholder="10-digit number"
            value={formData.contactPhone}
            onChange={handleChange}
          />
        </Field>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn--primary btn--lg">
          <Send size={18} />
          <span>{text.submitLabel}</span>
        </button>
      </div>
    </form>
  );
}

export default ReportForm;