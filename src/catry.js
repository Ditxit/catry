/**
 * Executes multiple tasks in parallel and returns their results.
 * Each task can be a function, a promise, or a direct value.
 * 
 * @param {...(Function|Promise|any)} tasks - The tasks to execute.
 * @returns {Promise<{error: Error|undefined, result: any|undefined}|Array<{error: Error|undefined, result: any|undefined}>>}
 */
async function catry(...tasks) {
    // Handle edge case of no tasks
    if (tasks.length === 0) { return { error: new Error('catry: no tasks provided'), result: undefined }; }

    const results = Promise.all(tasks.map(async (task) => {
        try {
            let result;
            if (typeof task === "function") {
                result = await task();
            } else if (task instanceof Promise) {
                result = await task;
            } else {
                result = task;
            }
            return { error: null, result };
        } catch (error) {
            return { error, result: undefined };
        }
    }));

    // When only one task is provided, return the result directly instead of an array
    if (tasks.length === 1) return results.then(results => results[0]);

    // For multiple tasks, return the array of results
    return results;
};

module.exports = catry;