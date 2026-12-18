const StatCard = ({ title, value }: { title: string; value: number }) => {
    return (
        <div>
            <h3>{title}</h3>
            <p>{value}</p>
        </div>
    );
};

export default StatCard;