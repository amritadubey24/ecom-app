import React, { useEffect, useState } from "react";
import axios from "axios";

const FilterCategory = ({ selected, onFilterChange, onClearFilter }) => {
    const [categories, setCategories] = useState([]);
    const [localSelected, setLocalSelected] = useState(selected || ""); // ✅ initialize with selected from parent
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await axios.get("/api/categories/all");
                setCategories(res.data.categories || []);
            } catch (err) {
                console.error("Category API error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    // ✅ Whenever parent changes selected (e.g., initial load)
    useEffect(() => {
        setLocalSelected(selected || "");
    }, [selected]);

    if (loading) return <p>Loading categories...</p>;

    const handleChange = (e) => {
        setLocalSelected(e.target.value);
    };

    const handleApply = () => {
        onFilterChange(localSelected);
    };

    const handleClear = () => {
        setLocalSelected("");
        onClearFilter("");
    };

    return (
        <div className="filterBox">
            <div className="filter-group">
                <select
                    className="form-select"
                    value={localSelected}
                    onChange={handleChange}
                >
                    <option value="">All Categories</option>
                    {categories
                        .filter((cat) => cat.isActive)
                        .map((cat) => (
                            <option key={cat._id} value={cat._id}>
                                {cat.name}
                            </option>
                        ))}
                </select>

                <div className="mt-2 d-flex gap-2">
                    <button
                        type="button"
                        className="apply-btn btn btn-primary btn-sm"
                        onClick={handleApply}
                    >
                        Apply
                    </button>

                    <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm"
                        onClick={handleClear}
                    >
                        Clear
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilterCategory;
