# Bonus Camp 7 — Complete Tasks

Goal: mark individual tasks as completed while keeping all existing features.

1. Create a Task interface in a separate file. It has a title (string) and completed (boolean).
2. Change the task state from string[] to Task[]. New tasks start with completed equal to false.
3. Update the add, delete, search and duplicate checks to work with task titles.
4. Create a toggle function in App. Use map to create a new array and change only the selected task.
5. Update the props interfaces in TodoList and TodoCard. Pass the toggle function through both components.
6. Connect the checkbox to the task's completed value and call the toggle function when it changes.
7. Show completed tasks with a line-through style. Show the number of completed tasks in App.

Task titles are still unique, so use the title as the key. Do not change titles in this exercise.

Check: add three tasks, complete the middle one, search for it, and uncheck it. The other tasks should not change. Deleting a completed task should update the completed count.
