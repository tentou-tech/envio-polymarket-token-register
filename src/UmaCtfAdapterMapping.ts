import { UmaCtfAdapter } from "generated";

UmaCtfAdapter.QuestionInitialized.handler(async ({ event, context }) => {
  context.QuestionInitialized.set({
    id: `${event.transaction.hash}-${event.logIndex}`,
    questionID: event.params.questionID,
    requestTimestamp: event.params.requestTimestamp,
    creator: event.params.creator,
    ancillaryData: event.params.ancillaryData,
    rewardToken: event.params.rewardToken,
    reward: event.params.reward,
    proposalBond: event.params.proposalBond,
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
    transactionHash: event.transaction.hash,
  });
});

UmaCtfAdapter.QuestionResolved.handler(async ({ event, context }) => {
  context.QuestionResolved.set({
    id: `${event.transaction.hash}-${event.logIndex}`,
    questionID: event.params.questionID,
    settledPrice: event.params.settledPrice,
    payouts: event.params.payouts,
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
    transactionHash: event.transaction.hash,
  });
});
