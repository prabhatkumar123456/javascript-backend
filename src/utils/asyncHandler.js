const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
  };
};

export { asyncHandler };

/*

Why we need it

Almost every controller talks to MongoDB, reads files, or checks passwords—all slow tasks that use async and await and return a Promise.
• Without asyncHandler: You have to write the same try { ... } catch (err) { next(err); } block inside every single controller function. Forgetting it on one route (especially in Express 4) leaves a failed request hanging until the browser times out.
• With asyncHandler: You wrap each controller once, keep the controller focused on its actual job, and guarantee every failure lands in one place (your Express error handler).

How it is written (piece by piece)

Read it from left to right as a function that builds another function:
• const asyncHandler = (requestHandler) => { ... }: Takes your controller function as an input named requestHandler.
• return (req, res, next) => { ... }: Hands a brand-new function back to Express. Express expects every route handler to accept those exact three arguments: the incoming request (req), the outgoing response (res), and the function that moves to the next step (next).
• requestHandler(req, res, next): Calls your actual controller and passes Express's three arguments into it.
• Promise.resolve(...): Wraps the return value in a standard Promise. If your controller is async, it already returns a Promise; if you ever wrap a plain synchronous function that throws, Promise.resolve still keeps the flow uniform.
• .catch((err) => next(err)): Attaches a safety net to that Promise. Passing any argument into next(err) tells Express, "Something failed—skip all remaining normal routes and jump straight to the 4-argument (err, req, res, next) error handler."

What happens at runtime (step by step)

1. Server startup: When your route file runs router.get("/notes", asyncHandler(getNotes)), asyncHandler runs once. It does not query the database yet—it just returns the inner (req, res, next) wrapper to Express.
2. Client sends a request: A user hits GET /notes. Express calls that inner wrapper and passes in the real req, res, and next.
3. Happy path: The wrapper runs getNotes(req, res, next). MongoDB returns the notes, getNotes calls res.status(200).json(notes), and .catch(...) never runs.
4. Error path: MongoDB disconnects or your controller throws an error. The Promise rejects, .catch((err) => next(err)) catches it, and Express forwards err directly to your global error middleware so the client gets a clean JSON error instead of a hanging request. 
*/
