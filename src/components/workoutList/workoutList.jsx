import { useState } from "react";
import WorkoutCard from "../workoutCard/workoutCard";

import './workoutList.css';

const WorkoutList = () => {
    const [id, setId] = useState(0);
    const [workouts, setWorkouts] = useState([]);
    const [workout, setWorkout] = useState({id: id, name: null, sets: 1, reps: 1, days: []});

    const removeWorkout = (removeId) => {
        setWorkouts(workouts.filter((workout) => workout.id !== removeId));
    }

    return (
        <>
            <div className="workout-form-container">
                <h2>Create Workout</h2>
                <form className="creation-form" onSubmit={(e) => {
                    e.preventDefault();

                    if(workout.name && workout.sets > 0 && workout.reps > 0 && workout.days.length > 0) {
                        setWorkouts([...workouts, {...workout, id: id + 1}]);
                        setId(id + 1);
                        setWorkout({name: null, sets: 1, reps: 1, days: []});
                        e.target.reset();
                    } else {
                        alert("Please fill in all fields correctly.");
                    }
                }}>
                    <input type="text" onChange={(e) => setWorkout({ ...workout, name: e.target.value })} required placeholder="Workout Name"/>
                    <input type="number" onChange={(e) => setWorkout({ ...workout, sets: e.target.value ? parseInt(e.target.value) : 0 })} min={1} placeholder="Sets" required/>
                    <input type="number" onChange={(e) => setWorkout({ ...workout, reps: e.target.value ? parseInt(e.target.value) : 0 })} min={1} placeholder="Reps" required/>
                    <div className="days-checkboxes">
                        {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                            <label key={day}>
                                <input
                                    type="checkbox"
                                    checked={workout.days.includes(day)}
                                    onChange={() => {
                                        if (workout.days.includes(day)) {
                                            setWorkout({ ...workout, days: workout.days.filter((d) => d !== day) });
                                        } else {
                                            setWorkout({ ...workout, days: [...workout.days, day] });
                                        }
                                    }}
                                />
                                {day}
                            </label>
                        ))}
                    </div>
                    <button type="submit">Add Workout</button>
                </form>
            </div>
            <section className="workout-list">
                <h2>Workout List: {workouts.length}</h2>
                {workouts.length > 0 ? workouts.map((exercise) => (
                    <div key={exercise.id} className="workout-item">
                        <button className="remove-button" onClick={() => removeWorkout(exercise.id)}>Remove Workout</button>
                        <WorkoutCard key={exercise.id} exercise={exercise} />
                    </div>
                )) : (
                    <p>No workouts available</p>
                )}
            </section>
        </>
    );
};

export default WorkoutList;
