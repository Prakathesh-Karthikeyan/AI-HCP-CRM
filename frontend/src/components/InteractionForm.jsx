import { useState, useEffect } from "react";
import axios from "axios";
import { saveInteraction } from "../services/api";
import { toast } from "react-toastify";


function InteractionForm({
  selectedInteraction,
  refreshInteractions,
  aiData
}) {


  const initialForm = {
    hcp_name: "",
    interaction_type: "Meeting",
    date: "",
    time: "",
    attendees: "",
    topics_discussed: "",
    materials_shared: "",
    sentiment: "Positive",
    outcomes: "",
    follow_up: ""
  };


  const [formData, setFormData] = useState(initialForm);



  // Edit existing interaction

  useEffect(() => {

    if (selectedInteraction) {

      setFormData(selectedInteraction);

    } else {

      setFormData(initialForm);

    }

  }, [selectedInteraction]);





  // AI Auto Fill

  useEffect(() => {

    if (aiData) {

      setFormData((prev) => ({

        ...prev,
        ...aiData

      }));

    }

  }, [aiData]);






  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };







  const handleSave = async () => {


    try {


      // Only send database fields

      const saveData = {

        hcp_name: formData.hcp_name,

        interaction_type: formData.interaction_type,

        date: formData.date,

        time: formData.time,

        attendees: formData.attendees,

        topics_discussed: formData.topics_discussed,

        materials_shared: formData.materials_shared,

        sentiment: formData.sentiment,

        outcomes: formData.outcomes,

        follow_up: formData.follow_up

      };




      if (selectedInteraction) {


        await axios.put(

          `http://127.0.0.1:8000/interactions/${selectedInteraction.id}`,

          saveData

        );


        toast.success(
          "Interaction Updated Successfully!"
        );



      } else {



        await saveInteraction(saveData);


        toast.success(
          "Interaction Saved Successfully!"
        );


      }




      if (refreshInteractions) {

        refreshInteractions();

      }



      setFormData(initialForm);



    } catch(error) {


      console.log(error);


      toast.error(
        "Operation Failed"
      );


    }


  };







  return (

    <div className="card">


      <h2>

        {
          selectedInteraction
          ?
          "Edit HCP Interaction"
          :
          "Log HCP Interaction"
        }

      </h2>





      <input
        name="hcp_name"
        placeholder="HCP Name"
        value={formData.hcp_name}
        onChange={handleChange}
      />



      <input
        name="interaction_type"
        placeholder="Interaction Type"
        value={formData.interaction_type}
        onChange={handleChange}
      />



      <input
        name="date"
        placeholder="Date"
        value={formData.date}
        onChange={handleChange}
      />



      <input
        name="time"
        placeholder="Time"
        value={formData.time}
        onChange={handleChange}
      />



      <textarea
        name="attendees"
        placeholder="Attendees"
        rows="2"
        value={formData.attendees}
        onChange={handleChange}
      />



      <textarea
        name="topics_discussed"
        placeholder="Topics Discussed"
        rows="4"
        value={formData.topics_discussed}
        onChange={handleChange}
      />



      <textarea
        name="materials_shared"
        placeholder="Materials Shared"
        rows="3"
        value={formData.materials_shared}
        onChange={handleChange}
      />



      <textarea
        name="outcomes"
        placeholder="Outcomes"
        rows="3"
        value={formData.outcomes}
        onChange={handleChange}
      />



      <textarea
        name="follow_up"
        placeholder="Follow Up"
        rows="3"
        value={formData.follow_up}
        onChange={handleChange}
      />



      <button onClick={handleSave}>

        {
          selectedInteraction
          ?
          "Update"
          :
          "Save"
        }

      </button>



    </div>

  );


}


export default InteractionForm;