import { calcPercentile, calcPercentileInverted } from "./percentile";
import { SEED_DATA } from "./seedData";
import { UserInputs } from "./store";

export type CategoryScores = {
  height: number | null;
  physique: number | null;
  money: number | null;
  strength: number | null;
  status: number | null;
};

function avg(nums: number[]): number {
  if (nums.length === 0) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

export function computeScores(inputs: UserInputs): CategoryScores {
  // Height
  let height: number | null = null;
  if (inputs.height !== undefined) {
    height = calcPercentile(inputs.height, SEED_DATA.height.mean, SEED_DATA.height.sd);
  }

  // Physique — lower body fat is better; weight is secondary
  let physique: number | null = null;
  const physiqueScores: number[] = [];
  if (inputs.bodyFat !== undefined) {
    physiqueScores.push(
      calcPercentileInverted(inputs.bodyFat, SEED_DATA.bodyFat.mean, SEED_DATA.bodyFat.sd)
    );
  }
  if (physiqueScores.length > 0) {
    physique = avg(physiqueScores);
  }

  // Money
  let money: number | null = null;
  const moneyScores: number[] = [];
  if (inputs.salary !== undefined) {
    moneyScores.push(calcPercentile(inputs.salary, SEED_DATA.salary.mean, SEED_DATA.salary.sd));
  }
  if (inputs.netWorth !== undefined) {
    moneyScores.push(
      calcPercentile(inputs.netWorth, SEED_DATA.netWorth.mean, SEED_DATA.netWorth.sd)
    );
  }
  if (moneyScores.length > 0) {
    money = avg(moneyScores);
  }

  // Strength
  let strength: number | null = null;
  const strengthScores: number[] = [];
  if (inputs.bench !== undefined) {
    strengthScores.push(calcPercentile(inputs.bench, SEED_DATA.bench.mean, SEED_DATA.bench.sd));
  }
  if (inputs.squat !== undefined) {
    strengthScores.push(calcPercentile(inputs.squat, SEED_DATA.squat.mean, SEED_DATA.squat.sd));
  }
  if (inputs.deadlift !== undefined) {
    strengthScores.push(
      calcPercentile(inputs.deadlift, SEED_DATA.deadlift.mean, SEED_DATA.deadlift.sd)
    );
  }
  if (inputs.pullups !== undefined) {
    strengthScores.push(
      calcPercentile(inputs.pullups, SEED_DATA.pullups.mean, SEED_DATA.pullups.sd)
    );
  }
  if (strengthScores.length > 0) {
    strength = avg(strengthScores);
  }

  // Status — take the best platform
  let status: number | null = null;
  const statusScores: number[] = [];
  if (inputs.igFollowers !== undefined) {
    statusScores.push(
      calcPercentile(inputs.igFollowers, SEED_DATA.igFollowers.mean, SEED_DATA.igFollowers.sd)
    );
  }
  if (inputs.tiktokFollowers !== undefined) {
    statusScores.push(
      calcPercentile(
        inputs.tiktokFollowers,
        SEED_DATA.tiktokFollowers.mean,
        SEED_DATA.tiktokFollowers.sd
      )
    );
  }
  if (inputs.xFollowers !== undefined) {
    statusScores.push(
      calcPercentile(inputs.xFollowers, SEED_DATA.xFollowers.mean, SEED_DATA.xFollowers.sd)
    );
  }
  if (statusScores.length > 0) {
    status = Math.max(...statusScores);
  }

  return { height, physique, money, strength, status };
}

export function overallScore(scores: CategoryScores): number {
  const values = Object.values(scores).filter((v): v is number => v !== null);
  if (values.length === 0) return 0;
  return avg(values);
}
