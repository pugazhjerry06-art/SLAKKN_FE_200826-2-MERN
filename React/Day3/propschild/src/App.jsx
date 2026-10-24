
import Card from "./components/card";



const App = () => {
    return (
        <div className='flex gap-4 p-5'>

            <Card title="Student Details">
                <p>Name: Pugazh M</p>
                <p>Course: React JS</p>
            </Card>

            <Card title="Class Timing">
                <p>12 PM to 2 PM</p>
            </Card>
        

        </div>
    );
};

export default App;