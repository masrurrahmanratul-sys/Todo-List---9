const todofactory = (name, description, dueDate, note = "", checklist = [], priority) => {
    return {
        name,
        description,
        dueDate,
        note,
        checklist,
        priority,
        complete: false
    }
};

const projectfactory = (name) => {
    let todos = [];
    return {
        name,
        todos
    }
}