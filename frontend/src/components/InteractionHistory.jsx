import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { CSVLink } from "react-csv";


function InteractionHistory({
  onEdit,
  refresh
}) {

  const [interactions, setInteractions] = useState([]);
  const [search, setSearch] = useState("");


  useEffect(() => {

    fetchInteractions();

  }, [refresh]);


  const fetchInteractions = async () => {

    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/interactions/"
      );

      setInteractions(res.data);

    } catch (error) {

      console.log(error);

    }

  };


  const deleteInteraction = async (id) => {

    try {

      await axios.delete(
        `http://127.0.0.1:8000/interactions/${id}`
      );


      toast.success("Interaction Deleted");


      fetchInteractions();


    } catch(error) {

      toast.error("Delete Failed");

    }

  };


  const filteredInteractions = interactions.filter((item)=>{

    const value = search.toLowerCase();


    return (

      item.hcp_name?.toLowerCase().includes(value)

      ||

      item.interaction_type?.toLowerCase().includes(value)

      ||

      item.topics_discussed?.toLowerCase().includes(value)

    );

  });



return (

<div className="card history-card">


<div className="history-header">

<h3>Interaction History</h3>


<CSVLink

data={interactions}

filename="hcp_interactions_report.csv"

className="export-btn"

>

Export CSV

</CSVLink>


</div>


<input

type="text"

placeholder="Search HCP, Type, Topic..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

className="search-box"

/>


<div className="table-container">


<table>


<thead>

<tr>

<th>HCP Name</th>

<th>Type</th>

<th>Date</th>

<th>Topic</th>

<th>Sentiment</th>

<th>Actions</th>

</tr>

</thead>


<tbody>


{
filteredInteractions.map((item)=>(


<tr key={item.id}>


<td>{item.hcp_name}</td>


<td>

<span className="type-badge">

{item.interaction_type}

</span>

</td>


<td>{item.date}</td>


<td>{item.topics_discussed}</td>


<td>


<span
className={
item.sentiment==="Positive"
?
"positive-badge"
:
"negative-badge"
}
>

{item.sentiment}

</span>


</td>



<td>


<button

className="edit-btn"

onClick={()=>onEdit(item)}

>

Edit

</button>



<button

className="delete-btn"

onClick={()=>deleteInteraction(item.id)}

>

Delete

</button>


</td>


</tr>


))

}


</tbody>


</table>


</div>


</div>

);


}


export default InteractionHistory;