import { useNavigate } from "react-router-dom";
import AddCard from "../../components/Model/AddCard";
import type { CardData } from "../../components/Model/AddCard";

const AddNewCard = () => {
    const navigate = useNavigate();

    const handleAdd = (_card: CardData) => {
        navigate("/checkout");
    };

    return <AddCard onBack={() => navigate(-1)} onAdd={handleAdd} />;
};

export default AddNewCard;
