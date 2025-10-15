import Btn from "./btn";

function Card({ description, onEdit, onDelete, label1, label2 }) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-100 rounded shadow">
      <p className="text-lg">{description}</p>
      <div className="flex gap-2">
        <Btn
          onClick={onEdit}
          label={label1}
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
        />
        <Btn
          onClick={onDelete}
          label2={label2}
          className={"bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"}
        />
      </div>
    </div>
  );
}

export default Card;
