# Caretaker card

A small dashboard card for the [HA Health Check app](https://github.com/dmzickus/ha-healthcheck): your
Health Check score, what Caretaker is doing (looking into something, waiting for your approval, done),
and a button to open it.

![card](https://raw.githubusercontent.com/dmzickus/caretaker-card/main/screenshot.png)

## Install
HACS → ⋮ → Custom repositories → `https://github.com/dmzickus/caretaker-card` (type: Dashboard) →
install **Caretaker card**, then reload the browser.

```yaml
type: custom:caretaker-card
```

Options (all optional): `title`, `status_entity` (default `sensor.caretaker_status`),
`score_entity` (default `sensor.health_check_score`), `app_path`.

The sensors come from the HA Health Check app (0.9.1 or newer). Without it the card shows "Not set up".
