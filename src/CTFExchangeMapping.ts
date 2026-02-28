import { CTFExchange, NegRiskCTFExchange } from "generated";

CTFExchange.TokenRegistered.handler(async ({ event, context }) => {
  context.TokenRegistered.set({
    id: `${event.transaction.hash}-${event.logIndex}`,
    token0: event.params.token0,
    token1: event.params.token1,
    conditionId: event.params.conditionId,
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
    transactionHash: event.transaction.hash,
  });
});

NegRiskCTFExchange.TokenRegistered.handler(async ({ event, context }) => {
  context.TokenRegistered.set({
    id: `${event.transaction.hash}-${event.logIndex}`,
    token0: event.params.token0,
    token1: event.params.token1,
    conditionId: event.params.conditionId,
    blockNumber: event.block.number,
    blockTimestamp: event.block.timestamp,
    transactionHash: event.transaction.hash,
  });
});
