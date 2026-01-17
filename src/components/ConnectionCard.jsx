const ConnectionCard = ({ data }) => {
  const { firstName, lastName, age, gender, photoUrl, about } = data;

  return (
    <div className="card card-side bg-base-300 shadow-sm w-1/2 my-4">
      <figure>
        <img src={photoUrl} alt="User" className="w-40" />
      </figure>
      <div className="card-body">
        <h2 className="card-title font-medium text-xl">
          {firstName + " " + lastName}
        </h2>
        {age && gender && <p>{age + ", " + gender}</p>}
        <p>{about}</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Remove connection</button>
        </div>
      </div>
    </div>
  );
};

export default ConnectionCard;
