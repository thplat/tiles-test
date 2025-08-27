import { AssetLoader } from '@heliks/tiles-assets/lib/asset-loader';
import { Stack, State, Transform, Vec2, World } from '@heliks/tiles-engine';
import { TmxSpawnMap } from '@heliks/tiles-tmx';


export class Play implements State<World> {

  public onStart(world: World): void {
      const handle = world.get(AssetLoader).load('untitled.tmj');

      world.insert(
        new Transform(),
        new TmxSpawnMap(handle),
      );
  }

  public update(stack: Stack<State<World>>, world: World): void {

  }

}
