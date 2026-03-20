import React, { useState, ChangeEvent, FormEvent, useRef } from "react";
import { TournamentRegister } from "../../data/tournaments";

interface TournamentData {
  tournament_name: string;
  sport_type: string;
  start_date: string;
  end_date: string;
  description: string;
  banner_image: File | null;
}

const defaultData: TournamentData = {
  tournament_name: "",
  sport_type: "",
  start_date: "",
  end_date: "",
  description: "",
  banner_image: null,
};

interface ValidationErrors {
  tournament_name?: string;
  sport_type?: string;
  start_date?: string;
  end_date?: string;
}

const AddTournament: React.FC = () => {
  const [data, setData] = useState<TournamentData>(defaultData);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [message, setMessage] = useState<string>("");
  const [msgType, setMsgType] = useState<"success" | "danger">("success");

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setData({ ...data, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setData({ ...data, banner_image: e.target.files[0] });
    }
  };

  const validate = (): boolean => {
    const newErrors: ValidationErrors = {};
    if (!data.tournament_name.trim()) newErrors.tournament_name = "Tournament name is required";
    if (!data.sport_type.trim()) newErrors.sport_type = "Sport type is required";
    if (!data.start_date.trim()) newErrors.start_date = "Start date is required";
    if (!data.end_date.trim()) newErrors.end_date = "End date is required";
    if (data.start_date && data.end_date && data.start_date > data.end_date) {
      newErrors.end_date = "End date cannot be before start date";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await TournamentRegister(data as any);

      setMessage(res.message || "Something went wrong");
      setMsgType(res.status ? "success" : "danger");

      setTimeout(() => {
        setMessage("");
        if (res.status) {
          setData(defaultData);
          if (fileInputRef.current) fileInputRef.current.value = "";
        }
      }, 2000);
    } catch (err) {
      console.error(err);
      setMessage("Failed to add tournament. Check server.");
      setMsgType("danger");
      setTimeout(() => setMessage(""), 2000);
    }
  };

  return (
    <div className="container my-5">
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-header bg-light border-bottom-0 text-center py-3">
          <h4 className="mb-0 text-primary fw-bold">Add Tournament</h4>
        </div>

        <div className="card-body p-4">
          {message && (
            <div
              className={`alert alert-${msgType} text-center fw-semibold`}
              role="alert"
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                className={`form-control form-control-lg rounded-pill shadow-sm ${errors.tournament_name ? "is-invalid" : ""
                  }`}
                name="tournament_name"
                placeholder="Tournament Name"
                value={data.tournament_name}
                onChange={handleChange}
              />
              {errors.tournament_name && (
                <div className="invalid-feedback">{errors.tournament_name}</div>
              )}
            </div>

            <div className="mb-3">
              <select
                className={`form-select form-select-lg rounded-pill shadow-sm ${errors.sport_type ? "is-invalid" : ""
                  }`}
                name="sport_type"
                value={data.sport_type}
                onChange={handleChange}
              >
                <option value="">Select Sport</option>
                <option value="Cricket">Cricket</option>
                <option value="Football">Football</option>
              </select>
              {errors.sport_type && (
                <div className="invalid-feedback">{errors.sport_type}</div>
              )}
            </div>

            <div className="row mb-3 g-3">
              <div className="col-md-6">
                <input
                  type="date"
                  className={`form-control form-control-lg rounded shadow-sm ${errors.start_date ? "is-invalid" : ""
                    }`}
                  name="start_date"
                  value={data.start_date}
                  onChange={handleChange}
                />
                {errors.start_date && (
                  <div className="invalid-feedback">{errors.start_date}</div>
                )}
              </div>
              <div className="col-md-6">
                <input
                  type="date"
                  className={`form-control form-control-lg rounded shadow-sm ${errors.end_date ? "is-invalid" : ""
                    }`}
                  name="end_date"
                  value={data.end_date}
                  onChange={handleChange}
                />
                {errors.end_date && (
                  <div className="invalid-feedback">{errors.end_date}</div>
                )}
              </div>
            </div>

            <div className="mb-3">
              <textarea
                className="form-control form-control-lg rounded shadow-sm"
                name="description"
                placeholder="Description"
                value={data.description}
                onChange={handleChange}
                rows={3}
              />
            </div>

            <div className="mb-4">
              <input
                type="file"
                className="form-control form-control-lg rounded shadow-sm"
                accept=".jpg,.jpeg,.png"
                onChange={handleFile}
                ref={fileInputRef}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg w-100 fw-bold shadow-sm"
            >
              Add Tournament
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTournament;