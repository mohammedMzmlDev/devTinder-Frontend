const Card = (user) => {
  user = user.user;
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img src={user.photoURL} alt="image" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {user.firstName} | {user.age}
        </h2>
        <p>{user.about}</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Connect</button>
          <button className="btn btn-primary">Pass</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
