import { useState, useEffect } from 'react';
import { getAllRestaurants } from '../../restaurant';
import { addItemToMenuMock } from '../../restaurant';

export function AdminAddItem() {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurantId, setSelectedRestaurantId] = useState('');
  const [itemName, setItemName] = useState('');
  const [itemDescription, setItemDescription] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    getAllRestaurants().then((r) => {
      if (r.success && r.list.length) setRestaurants(r.list);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    const rid = selectedRestaurantId.trim();
    if (!rid || !itemName.trim()) {
      setMessage('Select a restaurant and enter item name.');
      return;
    }
    const result = await addItemToMenuMock(rid, {
      itemName: itemName.trim(),
      itemDescription: itemDescription.trim() || '',
      itemPrice: itemPrice ? parseFloat(itemPrice) : 0,
      imageUrl: imageUrl.trim() || '',
    });
    if (result.success) {
      setMessage(`✓ Item added. Response: ${JSON.stringify(result.response)}`);
      setItemName('');
      setItemDescription('');
      setItemPrice('');
      setImageUrl('');
    } else {
      setMessage(`Error: ${result.message}`);
    }
  };

  return (
    <div className="admin-section card">
      <h2>➕ Add Item to Restaurant</h2>
      <div className="card-inner">
        <form onSubmit={handleSubmit} className="add-item-form">
          <div className="form-group">
            <label>Restaurant</label>
            <select
              value={selectedRestaurantId}
              onChange={(e) => setSelectedRestaurantId(e.target.value)}
              required
            >
              <option value="">Select restaurant</option>
              {restaurants.map((r) => (
                <option key={r.restaurantID ?? r.id} value={r.restaurantID ?? r.id}>
                  {r.restaurantName ?? r.name} (ID: {r.restaurantID ?? r.id})
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Item Name</label>
            <input
              type="text"
              placeholder="Item name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              placeholder="Description"
              value={itemDescription}
              onChange={(e) => setItemDescription(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              placeholder="Price"
              step={0.01}
              min={0}
              value={itemPrice}
              onChange={(e) => setItemPrice(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Image URL</label>
            <input
              type="text"
              placeholder="Image URL"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>
          <button type="submit">Add Item (Mock)</button>
        </form>
        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}
