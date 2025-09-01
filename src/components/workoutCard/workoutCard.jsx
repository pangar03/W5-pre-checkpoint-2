import { useState } from "react";

import './workoutCard.css';

const WorkoutCard = ({exercise}) => {
    const [name, setName] = useState(exercise.name);
    const [reps, setReps] = useState(exercise.reps);
    const [sets, setSets] = useState(exercise.sets);
    const [days, setDays] = useState(exercise.days);

    const [displayForm, setDisplayForm] = useState(false);

    const [editedWorkout, setEditedWorkout] = useState({name, reps, sets, days});

    const handleSubmit = (e) => {
        e.preventDefault();

        setName(editedWorkout.name || name);
        setReps(editedWorkout.reps || reps);
        setSets(editedWorkout.sets || sets);
        setDays(editedWorkout.days || days);

        setDisplayForm(false);
        setEditedWorkout({name, reps, sets, days});
    }

    return (
        <section className="workout-card">
            <div className="workout-car__info">
                <h2>{name}</h2>
                <h4>Sets number: {sets}</h4>
                <h4>Reps number: {reps}</h4>
                <h4>Days: {days.join(", ")}</h4>
            </div>
            <button className="edit-workout" onClick={() => {
                setEditedWorkout({name, reps, sets, days});
                setDisplayForm(!displayForm)
            }}>Edit Workout</button>
            <form className="edit-workout__form" style={displayForm ? { display: "block" } : { display: "none" }} onSubmit={(e) => handleSubmit(e)}>
                <input type="text" onChange={(e) => setEditedWorkout({ ...editedWorkout, name: e.target.value ? e.target.value : name })} placeholder="Workout name"/>
                <input type="number" onChange={(e) => setEditedWorkout({ ...editedWorkout, sets: e.target.value ? parseInt(e.target.value) : sets })} min={1} placeholder="Sets"/>
                <input type="number" onChange={(e) => setEditedWorkout({ ...editedWorkout, reps: e.target.value ? parseInt(e.target.value) : reps })} min={1} placeholder="Reps"/>
                <div className="days-checkboxes">
                    {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                        <label key={day}>
                            <input
                                type="checkbox"
                                checked={editedWorkout.days.includes(day)}
                                onChange={() => {
                                    if (editedWorkout.days.includes(day)) {
                                        setEditedWorkout({ ...editedWorkout, days: editedWorkout.days.filter((d) => d !== day) });
                                    } else {
                                        setEditedWorkout({ ...editedWorkout, days: [...editedWorkout.days, day] });
                                    }
                                }}
                            />
                            {day}
                        </label>
                    ))}
                </div>
                <button type="submit">Save Changes</button>
            </form>
        </section>
    )
};

export default WorkoutCard;