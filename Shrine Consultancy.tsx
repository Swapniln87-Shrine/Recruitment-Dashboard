"use client";

import { useState } from "react";

type WorkHistory = {
  company: string;
  role: string;
  duration: string;
};

type Candidate = {
  id: string;
  name: string;
  email: string;
  designation: string;
  experience: number;
  skills: string[];
  workHistory: WorkHistory[];
};

const candidates: Candidate[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    email: "rahul@example.com",
    designation: "Senior React Developer",
    experience: 6,
    skills: [
      "React",
      "TypeScript",
      "Next.js",
      "Node.js",
    ],
    workHistory: [
      {
        company: "Infosys",
        role: "Frontend Developer",
        duration: "2018 - 2021",
      },
      {
        company: "TCS",
        role: "Senior React Developer",
        duration: "2021 - Present",
      },
    ],
  },
  {
    id: "2",
    name: "Priya Patel",
    email: "priya@example.com",
    designation: "Node.js Developer",
    experience: 5,
    skills: [
      "Node.js",
      "Express",
      "MongoDB",
      "AWS",
    ],
    workHistory: [
      {
        company: "Wipro",
        role: "Backend Developer",
        duration: "2019 - 2022",
      },
      {
        company: "Capgemini",
        role: "Node.js Developer",
        duration: "2022 - Present",
      },
    ],
  },
  {
    id: "3",
    name: "Amit Verma",
    email: "amit@example.com",
    designation: "Full Stack Developer",
    experience: 7,
    skills: [
      "React",
      "Node.js",
      "PostgreSQL",
      "AWS",
    ],
    workHistory: [
      {
        company: "Cognizant",
        role: "Software Engineer",
        duration: "2017 - 2020",
      },
      {
        company: "Accenture",
        role: "Full Stack Developer",
        duration: "2020 - Present",
      },
    ],
  },
];

export default function Dashboard() {
  const [term, setTerm] = useState("");
  const [selectedCandidate, setSelectedCandidate] =
    useState<Candidate | null>(null);

  const filteredCandidates = candidates.filter(
    (candidate) =>
      candidate.name
        .toLowerCase()
        .includes(term.toLowerCase()) ||
      candidate.designation
        .toLowerCase()
        .includes(term.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-3xl font-bold">
          Client Dashboard
        </h1>

        <p className="mb-6 text-gray-600">
          Showing {filteredCandidates.length} of{" "}
          {candidates.length} candidates
        </p>

        <div className="mb-6">
          <input
            type="text"
            value={term}
            onChange={(e) =>
              setTerm(e.target.value)
            }
            placeholder="Search by candidate name or role..."
            className="w-full rounded-lg border border-gray-300 bg-white p-3 text-black placeholder:text-gray-400 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {filteredCandidates.length === 0 ? (
          <div className="rounded-lg border bg-white p-5 text-gray-500">
            No candidates found.
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="rounded-lg border bg-white p-5 shadow-sm"
              >
                <h2 className="text-xl font-semibold">
                  {candidate.name}
                </h2>

                <p className="mt-1 text-gray-700">
                  {candidate.designation}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  {candidate.email}
                </p>

                <p className="mt-2 text-sm">
                  Experience:{" "}
                  {candidate.experience} years
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedCandidate(
                      candidate
                    )
                  }
                  className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  View Profile
                </button>
              </div>
            ))}
          </div>
        )}

        {selectedCandidate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold">
                    {selectedCandidate.name}
                  </h2>

                  <p className="text-gray-600">
                    {
                      selectedCandidate.designation
                    }
                  </p>

                  <p className="text-sm text-gray-500">
                    {selectedCandidate.email}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedCandidate(
                      null
                    )
                  }
                  className="rounded-lg bg-gray-600 px-4 py-2 text-white hover:bg-gray-700"
                >
                  Close
                </button>
              </div>

              <div className="mt-6">
                <h3 className="mb-2 text-lg font-semibold">
                  Experience
                </h3>

                <p>
                  {
                    selectedCandidate.experience
                  }{" "}
                  years
                </p>
              </div>

              <div className="mt-6">
                <h3 className="mb-3 text-lg font-semibold">
                  Skills
                </h3>

                <div className="flex flex-wrap gap-2">
                  {selectedCandidate.skills.map(
                    (skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-blue-100 px-3 py-1 text-sm"
                      >
                        {skill}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="mb-3 text-lg font-semibold">
                  Work History
                </h3>

                <div className="space-y-3">
                  {selectedCandidate.workHistory.map(
                    (job) => (
                      <div
                        key={`${job.company}-${job.role}`}
                        className="rounded-lg border p-4"
                      >
                        <p className="font-semibold">
                          {job.role}
                        </p>

                        <p>{job.company}</p>

                        <p className="text-sm text-gray-500">
                          {job.duration}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}