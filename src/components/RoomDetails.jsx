const RoomDetails = ({ room }) => {
    return (
        <div className="card p-3 mb-3">
            <h5>Room Type: {room.type}</h5>
            <p>Price: ${room.price}</p>
            <p>
                Status:{" "}
                {room.available ? "Available ✅" : "Not Available ❌"}
            </p>
        </div>
    );
};

export default RoomDetails;