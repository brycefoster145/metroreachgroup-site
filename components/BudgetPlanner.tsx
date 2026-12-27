"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  BUDGET_DEFAULT,
  BUDGET_MAX,
  BUDGET_MIN,
  BUDGET_STEP,
  formatUsd,
  getIndustry,
  industries,
} from "@/lib/site";

export function BudgetPlanner() {
  const router = useRouter();
  const [industryId, setIndustryId] = useState("");
  const [budget, setBudget] = useState(BUDGET_DEFAULT);
  const industry = industryId ? getIndustry(industryId) : undefined;
  const ratio = (budget - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN);

  const plan = useMemo(() => {
    if (!industry) return null;
    return {
      industryId: industry.id,
      industryName: industry.name,
      adSpend: budget,
      planningNote: industry.planning,
    };
  }, [budget, industry]);

  return (
    <form className="planner" id="planner" onSubmit={(event) => event.preventDefault()}>
      <div className="planner-copy">
        <p className="eyebrow">Ad-budget and lead-flow planner</p>
        <h2>Separate the ad spend from the management fee.</h2>
        <p>
          Choose a business category and a monthly ad budget from {formatUsd(BUDGET_MIN)} to{" "}
          {formatUsd(BUDGET_MAX)}. This is an illustrative planning tool. It does not estimate
          leads or quote a fee.
        </p>
      </div>
      <div className="planner-grid">
        <div className="field">
          <label htmlFor="planner-industry">Business category</label>
          <select
            id="planner-industry"
            value={industryId}
            onChange={(event) => setIndustryId(event.target.value)}
          >
            <option value="">Choose a category</option>
            {industries.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
          {industry ? null : (
            <p className="hint">
              Choose a category to see the planning note in the breakdown below.
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="planner-budget">Monthly ad budget</label>
          <div className="budget-readout">
            <strong>{formatUsd(budget)}</strong>
            <span className="hint">Paid to Google or Meta</span>
          </div>
          <input
            id="planner-budget"
            name="budget"
            type="range"
            min={BUDGET_MIN}
            max={BUDGET_MAX}
            step={BUDGET_STEP}
            value={budget}
            style={{ ["--ratio" as string]: String(ratio) }}
            onChange={(event) => setBudget(Number(event.target.value))}
          />
        </div>
      </div>
      <div className="planner-result" aria-live="polite">
        {plan ? (
          <>
            <ul className="breakdown">
              <li>
                <span>Direct ad spend</span>
                <strong>{formatUsd(plan.adSpend)} / month</strong>
                <em>You pay Google and Meta directly from ad accounts your company owns.</em>
              </li>
              <li>
                <span>Month-to-month management</span>
                <strong>Billed separately, month to month</strong>
                <em>
                  The fee is confirmed in the written audit before any campaign starts. It is
                  not mixed into the ad budget.
                </em>
              </li>
              <li>
                <span>{plan.industryName} planning note</span>
                <strong>Prepare the market before spend starts</strong>
                <em>{plan.planningNote}</em>
              </li>
            </ul>
            <p className="condition-note">
              Illustrative planning tool. It does not quote a management fee, estimate lead
              volume, or predict cost per inquiry. The written audit confirms the fee before
              any campaign starts.
            </p>
          </>
        ) : (
          <p className="hint">
            Choose a category to see the split between direct ad spend and month-to-month
            management.
          </p>
        )}
      </div>
      {plan ? (
        <div className="planner-actions">
          <button
            className="button"
            type="button"
            onClick={() => {
              const params = new URLSearchParams();
              params.set("category", plan.industryId);
              params.set("budget", String(plan.adSpend));
              router.replace(`/?${params.toString()}#audit`, { scroll: false });
              window.dispatchEvent(
                new CustomEvent("metroreach:prefill", {
                  detail: { category: plan.industryId, budget: String(plan.adSpend) },
                }),
              );
              document.getElementById("audit")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
          >
            Use this plan in the audit request
          </button>
        </div>
      ) : (
        <p className="hint">
          The audit button appears after a category is selected, and it carries the category
          and budget into the form.
        </p>
      )}
    </form>
  );
}
