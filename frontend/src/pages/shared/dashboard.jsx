import API from "../../components/api";

function Dashboard() {
    const checkendpoint= async () => {
        const response = await API  .get("/api/get")
        console.log(response.data)
    }
    return (
        <div>
            <h1>Dashboard</h1>
            <button onClick={checkendpoint}>buttn</button>
        </div>
    );
}

export default Dashboard;
