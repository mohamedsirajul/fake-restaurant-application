import { useState, useEffect } from 'react';
import {
  getAllRestaurants,
  getRestaurantsByCategory,
  getRestaurantsByAddressAndName,
  addRestaurantMock,
} from '../../restaurant';

export function AdminRestaurantManagement() {
  const [category, setCategory] = useState('');
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [list, setList] = useState([]);
  const [message, setMessage] = useState('');
  const [addName, setAddName] = useState('');
  const [addAddress, setAddAddress] = useState('');
  const [addType, setAddType] = useState('');
  const [addParking, setAddParking] = useState(false);
  const [addResponse, setAddResponse] = useState('');

  const loadRestaurants = async () => {
    setMessage('');
    let result;
    if (category.trim()) {
      result = await getRestaurantsByCategory(category.trim());
    } else if (address.trim() || name.trim()) {
      result = await getRestaurantsByAddressAndName(address.trim(), name.trim());
    } else {
      result = await getAllRestaurants();
    }
    if (result.success) {
      setList(result.list);
      setMessage(result.list.length ? '' : 'No restaurants found.');
    } else {
      setMessage(`Error: ${result.message}`);
    }
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  const handleFilter = () => loadRestaurants();

  const handleAddRestaurant = async (e) => {
    e.preventDefault();
    setAddResponse('');
    if (!addName.trim() || !addAddress.trim()) {
      setAddResponse('Name and Address required.');
      return;
    }
    const result = await addRestaurantMock({
      restaurantName: addName.trim(),
      address: addAddress.trim(),
      type: addType.trim() || '',
      parkingLot: addParking,
    });
    if (result.success) {
      setAddResponse(`Response: ${JSON.stringify(result.response)}`);
    } else {
      setAddResponse(`Error: ${result.message}`);
    }
  };

  return (
    <div className="admin-section card">
      <h2>🍽 Restaurant Management</h2>
      <div className="card-inner">
        <div className="form-group">
          <h3>Filter Restaurants</h3>
          <div className="filters">
            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <input
              type="text"
              placeholder="Address (substring)"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button type="button" onClick={handleFilter}>
              Filter
            </button>
            <button type="button" onClick={() => { setCategory(''); setAddress(''); setName(''); loadRestaurants(); }}>
              Show All
            </button>
          </div>
        </div>
        <div className="form-group">
          <h3>Add Restaurant (Mock)</h3>
          <form onSubmit={handleAddRestaurant} className="form-add-restaurant">
            <input
              type="text"
              placeholder="Restaurant Name"
              value={addName}
              onChange={(e) => setAddName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Address"
              value={addAddress}
              onChange={(e) => setAddAddress(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Type"
              value={addType}
              onChange={(e) => setAddType(e.target.value)}
            />
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={addParking}
                onChange={(e) => setAddParking(e.target.checked)}
              />
              Parking lot
            </label>
            <button type="submit">Add Restaurant (Mock)</button>
          </form>
          {addResponse && <p className="message">{addResponse}</p>}
        </div>
        {message && <p className="message">{message}</p>}
        {list.length > 0 && (
          <div className="restaurants-grid">
            {list.map((r) => (
              <div key={r.restaurantID ?? r.id ?? r.restaurantName ?? Math.random()} className="card-item">
                <h4>{r.restaurantName ?? r.name ?? 'N/A'}</h4>
                <p><strong>ID:</strong> {r.restaurantID ?? r.id ?? '-'}</p>
                <p><strong>Address:</strong> {r.address ?? 'N/A'}</p>
                <p><strong>Type:</strong> {r.type ?? 'N/A'}</p>
                <p><strong>Parking:</strong> {r.parkingLot ? 'Yes' : 'No'}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
