import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePosts } from "../context/PostsContext";

const INITIAL_VALUES = {
  title: "",
  author: "",
  body: "",
};

export default function NewPostPage() {
  const { addPost } = usePosts();
  const navigate = useNavigate();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  function validate(formValues) {
    const nextErrors = {};

    if (!formValues.title.trim()) {
      nextErrors.title = "Title is required.";
    } else if (formValues.title.trim().length < 4) {
      nextErrors.title = "Title must be at least 4 characters.";
    }

    if (!formValues.author.trim()) {
      nextErrors.author = "Author name is required.";
    }

    if (!formValues.body.trim()) {
      nextErrors.body = "Post content is required.";
    } else if (formValues.body.trim().length < 15) {
      nextErrors.body = "Post content must be at least 15 characters.";
    }

    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    const updatedValues = { ...values, [name]: value };
    setValues(updatedValues);

    if (touched[name]) {
      const nextErrors = validate(updatedValues);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] || "" }));
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validate(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] || "" }));
  }

  function handleSUbmit(event) {
    event.preventDefault();

    setTouched({ title: true, author: true, body: true });
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    addPost(values);
    setValues(INITIAL_VALUES);
    navigate("/");
  }

  return (
    <section className="page form-page">
      <div className="page-header">
        <div>
          <h1>Publish a New Post</h1>
          <p className="page-subtitle">
            Fill out all required fields to add your post.
          </p>
        </div>
      </div>

      <form className="post-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            type="text"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "title-error" : undefined}
            placeholder="Enter a clear headline"
          />
          {errors.title && (
            <span id="title-error" className="field-error" role="alert">
              {errors.title}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="author">Author</label>
          <input
            id="author"
            name="author"
            type="text"
            value={values.author}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.author)}
            aria-describedby={errors.author ? "author-error" : undefined}
            placeholder="Your name"
          />
          {errors.author && (
            <span id="author-error" className="field-error" role="alert">
              {errors.author}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="body">Content</label>
          <textarea
            id="body"
            name="body"
            rows="6"
            value={values.body}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.body)}
            aria-describedby={errors.body ? "body-error" : undefined}
            placeholder="Write your article..."
          />
          {errors.body && (
            <span id="body-error" className="field-error" role="alert">
              {errors.body}
            </span>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Publish Post
          </button>
        </div>
      </form>
    </section>
  );
}
