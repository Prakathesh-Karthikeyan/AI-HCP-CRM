import { useEffect, useState } from "react";
import { getInteractions } from "../services/api";


function InteractionList() {

    const [interactions, setInteractions] = useState([]);


    useEffect(() => {

        loadInteractions();

    }, []);


    const loadInteractions = async () => {

        try {

            const response = await getInteractions();

            setInteractions(response.data);

        } catch(error) {

            console.log(error);

        }

    };


    return (
        <div className="card">

            <h2>Saved HCP Interactions</h2>


            {
                interactions.map((item)=>(
                    <div key={item.id}>

                        <h3>{item.hcp_name}</h3>

                        <p>
                            Date: {item.date}
                        </p>

                        <p>
                            Topics: {item.topics_discussed}
                        </p>

                        <hr />

                    </div>
                ))
            }

        </div>
    );
}


export default InteractionList;